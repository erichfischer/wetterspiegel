(function () {
  const FC = (window.FC = window.FC || {});

  const params = new URLSearchParams(window.location.search);
  FC.state = {
    lang: params.get("lang") || localStorage.getItem("ws_lang") || "de",
    theme: params.get("theme") || localStorage.getItem("ws_theme") || "dark",
    loc: params.get("loc") || "spiegel",
    cmpA: "schallbett",
    cmpB: "termen",
    mode: params.get("mode") || "seamless", // 'seamless' | 'ch1' | 'ch2' | 'local' | 'compare'
    selectedDay: "all", // 'all' or 'YYYY-MM-DD'
    detailTab: "levels", // 'levels' | 'clouds' | 'press' | 'table'
    showPoint: true,
    showCh1: true,
    showCh2: true,
    showSpread: true,
    showSpaghetti: false,
    lapseAdj: true,
    data: null,
    charts: {}
  };

  FC.t = function (k) {
    const d = FC.I18N[FC.state.lang] || FC.I18N.de;
    return d[k] !== undefined ? d[k] : k;
  };

  FC.fmt = function (v, dec) {
    if (v === null || v === undefined || Number.isNaN(+v)) return "–";
    return (+v).toFixed(dec !== undefined ? dec : 1);
  };

  FC.parseCET = function (iso) {
    // iso: "2026-12-22T15:00:00+01:00" or "2026-12-22T15:00"
    const dateKey = iso.slice(0, 10);
    const y = +iso.slice(0, 4);
    const m = +iso.slice(5, 7);
    const d = +iso.slice(8, 10);
    const hh = +iso.slice(11, 13);
    const dt = new Date(Date.UTC(y, m - 1, d));
    const dow = FC.t("dow")[dt.getUTCDay()];
    const mon = FC.t("months")[m - 1];
    return {
      iso,
      dateKey,
      y, m, d, hh,
      shortTime: `${String(hh).padStart(2, "0")}:00`,
      dayLabel: `${dow} ${d}. ${mon}`,
      axisLabel: hh === 0 ? `${dow} ${d}.` : `${String(hh).padStart(2, "0")}h`
    };
  };

  FC.chartColors = function () {
    const dark = FC.state.theme === "dark";
    return {
      dark,
      text: dark ? "#e2e8f0" : "#0f172a",
      muted: dark ? "#94a3b8" : "#64748b",
      grid: dark ? "rgba(148,163,184,0.14)" : "rgba(15,23,42,0.08)",
      midnight: dark ? "rgba(56,189,248,0.32)" : "rgba(2,132,199,0.28)",
      border: dark ? "#334155" : "#cbd5e1",
      tipBg: dark ? "rgba(15,23,42,0.95)" : "rgba(255,255,255,0.97)",
      plumeOuter: dark ? "rgba(56,189,248,0.14)" : "rgba(2,132,199,0.13)",
      plumeInner: dark ? "rgba(56,189,248,0.26)" : "rgba(2,132,199,0.24)"
    };
  };

  FC.disposeCharts = function () {
    Object.values(FC.state.charts).forEach((c) => {
      try { c.dispose(); } catch (e) {}
    });
    FC.state.charts = {};
  };

  FC.initChart = function (domId, group) {
    const el = document.getElementById(domId);
    if (!el || !window.echarts) return null;
    let inst = echarts.getInstanceByDom(el);
    if (inst) inst.dispose();
    inst = echarts.init(el);
    if (group) inst.group = group;
    FC.state.charts[domId] = inst;
    return inst;
  };

  // Build aligned timeline for a given location & mode
  FC.buildSiteTimeline = function (locKey, forceMode) {
    const D = FC.state.data;
    const loc = D.locations[locKey];
    const mode = forceMode || FC.state.mode;
    const ch1 = D.models.icon_ch1;
    const ch2 = D.models.icon_ch2;
    const locFc = D.local_forecast && D.local_forecast.sites ? D.local_forecast.sites[locKey] : null;

    // Map timestamps -> index for CH1, CH2, and Local Point Forecast
    const mapIdx = (arr) => {
      const m = new Map();
      (arr || []).forEach((ts, i) => m.set(ts.slice(0, 13), i));
      return m;
    };
    const mCh1 = mapIdx(ch1 && ch1.times_cet);
    const mCh2 = mapIdx(ch2 && ch2.times_cet);
    const mLoc = mapIdx(locFc && locFc.times_cet);

    let baseTimes = [];
    if (mode === "ch1" && ch1) baseTimes = ch1.times_cet;
    else if (mode === "local" && locFc) baseTimes = locFc.times_cet;
    else if (ch2) baseTimes = ch2.times_cet;
    else if (ch1) baseTimes = ch1.times_cet;

    const s1 = ch1 && ch1.sites ? ch1.sites[locKey] : null;
    const s2 = ch2 && ch2.sites ? ch2.sites[locKey] : null;

    // Lapse rate delta: -0.6 °C per 100m for (true_elev - model_hsurf)
    const dT1 = (FC.state.lapseAdj && s1 && s1.grid) ? -0.006 * (loc.elevation_m - s1.grid.nearest_hsurf_m) : 0;
    const dT2 = (FC.state.lapseAdj && s2 && s2.grid) ? -0.006 * (loc.elevation_m - s2.grid.nearest_hsurf_m) : 0;

    const addOff = (v, d) => (v === null || v === undefined ? null : +(v + d).toFixed(2));

    let ch1EndIdx = -1;
    const rows = baseTimes.map((iso, idx) => {
      const k = iso.slice(0, 13);
      const i1 = mCh1.has(k) ? mCh1.get(k) : -1;
      const i2 = mCh2.has(k) ? mCh2.get(k) : -1;
      const iL = mLoc.has(k) ? mLoc.get(k) : -1;
      if (i1 >= 0) ch1EndIdx = idx;

      const v1 = i1 >= 0 && s1 ? s1.variables : null;
      const v2 = i2 >= 0 && s2 ? s2.variables : null;

      // Primary ensemble source: CH1 inside 33h when seamless/ch1, else CH2
      const use1 = (mode === "ch1" || (mode === "seamless" && v1 !== null));
      const vp = use1 ? v1 : v2;
      const dTp = use1 ? dT1 : dT2;

      const pt = FC.parseCET(iso);

      // Point forecast values (already post-processed to local station/postal point!)
      const pTemp = iL >= 0 && locFc.tre200h0 ? locFc.tre200h0[iL] : null;
      const pTempP10 = iL >= 0 && locFc.treq10h0 ? locFc.treq10h0[iL] : null;
      const pTempP90 = iL >= 0 && locFc.treq90h0 ? locFc.treq90h0[iL] : null;
      const pRain = iL >= 0 && locFc.rre150h0 ? locFc.rre150h0[iL] : null;
      const pRainP10 = iL >= 0 && locFc.rreq10h0 ? locFc.rreq10h0[iL] : null;
      const pRainP90 = iL >= 0 && locFc.rreq90h0 ? locFc.rreq90h0[iL] : null;
      const pWind = iL >= 0 && locFc.fu3010h0 ? locFc.fu3010h0[iL] : null;
      const pGust = iL >= 0 && locFc.fu3010h1 ? locFc.fu3010h1[iL] : null;
      const pGustP90 = iL >= 0 && locFc.fu3q90h1 ? locFc.fu3q90h1[iL] : null;
      const pWdir = iL >= 0 && locFc.dkl010h0 ? locFc.dkl010h0[iL] : null;
      const pSun = iL >= 0 && locFc.sre000h0 ? locFc.sre000h0[iL] : null;
      const pZero = iL >= 0 && locFc.zprfr0hs ? locFc.zprfr0hs[iL] : null;
      const pJww = iL >= 0 && locFc.jww003i0 ? locFc.jww003i0[iL] : null;

      const tCh1 = v1 ? addOff(v1.t2m_c.median[i1], dT1) : null;
      const tCh2 = v2 ? addOff(v2.t2m_c.median[i2], dT2) : null;

      const tMed = mode === "local" ? pTemp : (vp ? addOff(vp.t2m_c.median[use1 ? i1 : i2], dTp) : pTemp);
      const tP10 = mode === "local" ? pTempP10 : (vp ? addOff(vp.t2m_c.p10[use1 ? i1 : i2], dTp) : pTempP10);
      const tP25 = mode === "local" ? null : (vp ? addOff(vp.t2m_c.p25[use1 ? i1 : i2], dTp) : null);
      const tP75 = mode === "local" ? null : (vp ? addOff(vp.t2m_c.p75[use1 ? i1 : i2], dTp) : null);
      const tP90 = mode === "local" ? pTempP90 : (vp ? addOff(vp.t2m_c.p90[use1 ? i1 : i2], dTp) : pTempP90);
      const tdMed = vp && vp.td2m_c ? addOff(vp.td2m_c.median[use1 ? i1 : i2], dTp) : null;

      const ii = use1 ? i1 : i2;
      const prMed = mode === "local" ? pRain : (vp ? vp.precip_1h_mm.median[ii] : pRain);
      const prP10 = mode === "local" ? pRainP10 : (vp ? vp.precip_1h_mm.p10[ii] : pRainP10);
      const prP90 = mode === "local" ? pRainP90 : (vp ? vp.precip_1h_mm.p90[ii] : pRainP90);
      const rain1h = vp && vp.rain_1h_mm ? vp.rain_1h_mm.median[ii] : (tMed !== null && tMed > 1.2 ? prMed : 0);
      const snow1h = vp && vp.snow_1h_mm ? vp.snow_1h_mm.median[ii] : (tMed !== null && tMed <= 0.4 ? prMed : 0);
      const grau1h = vp && vp.graupel_1h_mm ? vp.graupel_1h_mm.median[ii] : (tMed !== null && tMed > 0.4 && tMed <= 1.2 ? prMed : 0);
      const pop = vp && vp.probs ? vp.probs.pop_01_pct[ii] : (pRainP90 > 0.1 ? (pRain > 0.1 ? 75 : 35) : 5);
      const hsnow = vp && vp.hsnow_cm ? vp.hsnow_cm.median[ii] : null;

      const sunMin = vp && vp.sunshine_min ? vp.sunshine_min.median[ii] : pSun;
      const clct = vp && vp.clct_pct ? vp.clct_pct.median[ii] : (iL >= 0 && locFc.nprolohs ? Math.max(locFc.nprolohs[iL] || 0, locFc.npromths[iL] || 0, locFc.nprohihs[iL] || 0) : 50);
      const clcl = vp && vp.clcl_pct ? vp.clcl_pct.median[ii] : (iL >= 0 && locFc.nprolohs ? locFc.nprolohs[iL] : null);
      const clcm = vp && vp.clcm_pct ? vp.clcm_pct.median[ii] : (iL >= 0 && locFc.npromths ? locFc.npromths[iL] : null);
      const clch = vp && vp.clch_pct ? vp.clch_pct.median[ii] : (iL >= 0 && locFc.nprohihs ? locFc.nprohihs[iL] : null);
      const visKm = vp && vp.vis_km ? vp.vis_km.median[ii] : 20;
      const dbz = vp && vp.dbz_cmax ? vp.dbz_cmax.median[ii] : 0;

      const windMed = mode === "local" ? pWind : (vp ? vp.wspd_kmh.median[ii] : pWind);
      const gustMed = mode === "local" ? pGust : (vp ? vp.wgust_kmh.median[ii] : pGust);
      const gustP10 = vp ? vp.wgust_kmh.p10[ii] : null;
      const gustP90 = mode === "local" ? pGustP90 : (vp ? vp.wgust_kmh.p90[ii] : pGustP90);
      const wdir = vp && vp.wdir_deg ? vp.wdir_deg.ens_mean[ii] : pWdir;

      const snowlmt = vp && vp.snowlmt_m ? vp.snowlmt_m.median[ii] : (pZero !== null ? Math.max(0, pZero - 300) : null);
      const snowlmtP10 = vp && vp.snowlmt_m ? vp.snowlmt_m.p10[ii] : null;
      const snowlmtP90 = vp && vp.snowlmt_m ? vp.snowlmt_m.p90[ii] : null;
      const hzero = vp && vp.hzerocl_m ? vp.hzerocl_m.median[ii] : pZero;
      const pmslMed = vp && vp.pmsl_hpa ? vp.pmsl_hpa.median[ii] : null;

      // Spaghetti members for temperature & pressure
      const tMembers = (vp && vp.t2m_c && vp.t2m_c.members) ? vp.t2m_c.members.map((mArr) => addOff(mArr[ii], dTp)) : [];
      const pMembers = (vp && vp.pmsl_hpa && vp.pmsl_hpa.members) ? vp.pmsl_hpa.members.map((mArr) => mArr[ii]) : [];

      const iconSvg = FC.classifyWeatherIcon({
        clct: clct ?? 50,
        sunMin: sunMin ?? 0,
        precip: Math.max(prMed ?? 0, pRain ?? 0),
        snow: snow1h ?? 0,
        temp: pTemp ?? tMed ?? 8,
        visKm: visKm ?? 20,
        dbz: dbz ?? 0,
        hour: pt.hh,
        jww: pJww
      });

      return {
        ...pt,
        pTemp, pTempP10, pTempP90, pRain, pWind, pGust, pWdir, pSun,
        tCh1, tCh2, tMed, tP10, tP25, tP75, tP90, tdMed,
        prMed, prP10, prP90, rain1h, snow1h, grau1h, pop, hsnow,
        sunMin, clct, clcl, clcm, clch, visKm, dbz,
        windMed, gustMed, gustP10, gustP90, wdir,
        snowlmt, snowlmtP10, snowlmtP90, hzero, pmslMed,
        tMembers, pMembers,
        prCh1: v1 ? v1.precip_1h_mm.median[i1] : null,
        prCh2: v2 ? v2.precip_1h_mm.median[i2] : null,
        gustCh1: v1 ? v1.wgust_kmh.median[i1] : null,
        gustCh2: v2 ? v2.wgust_kmh.median[i2] : null,
        iconSvg
      };
    });

    // Also build 8-day Daily Cards summary (using seamless 9-day local forecast + ensemble where available!)
    const daySource = locFc ? FC.buildDailyCards(locKey, rows) : FC.buildDailyCardsFromRows(rows);

    return { loc, rows, ch1EndIdx, dayCards: daySource, s1, s2, dT1, dT2 };
  };

  FC.buildDailyCardsFromRows = function (rows) {
    const map = new Map();
    rows.forEach((r) => {
      if (!map.has(r.dateKey)) map.set(r.dateKey, []);
      map.get(r.dateKey).push(r);
    });
    const cards = [];
    for (const [dk, arr] of map.entries()) {
      if (arr.length < 4) continue;
      const temps = arr.map((x) => x.pTemp ?? x.tMed).filter((v) => v !== null);
      const rainSum = arr.reduce((s, x) => s + (x.prMed ?? x.pRain ?? 0), 0);
      const sunH = arr.reduce((s, x) => s + (x.sunMin ?? 0), 0) / 60;
      const mid = arr.find((x) => x.hh === 13) || arr[Math.floor(arr.length / 2)];
      cards.push({
        dateKey: dk,
        dow: FC.parseCET(dk + "T12:00").dayLabel.split(" ")[0],
        dateShort: dk.slice(8, 10) + "." + dk.slice(5, 7) + ".",
        tmin: temps.length ? Math.min(...temps) : 0,
        tmax: temps.length ? Math.max(...temps) : 0,
        rain: rainSum,
        sunH: sunH,
        iconSvg: mid.iconSvg
      });
    }
    return cards.slice(0, 8);
  };

  FC.buildDailyCards = function (locKey, modelRows) {
    // Combine modelRows with 9-day local_forecast for extended day strip!
    const locFc = FC.state.data.local_forecast.sites[locKey];
    if (!locFc || !locFc.times_cet) return FC.buildDailyCardsFromRows(modelRows);
    const byHour = new Map();
    modelRows.forEach((r) => byHour.set(r.iso.slice(0, 13), r));

    const dayMap = new Map();
    locFc.times_cet.forEach((iso, idx) => {
      const dk = iso.slice(0, 10);
      if (!dayMap.has(dk)) dayMap.set(dk, []);
      const mr = byHour.get(iso.slice(0, 13));
      const t = locFc.tre200h0 ? locFc.tre200h0[idx] : (mr ? mr.tMed : null);
      const pr = mr && mr.prMed !== null ? mr.prMed : (locFc.rre150h0 ? locFc.rre150h0[idx] : 0);
      const sun = locFc.sre000h0 ? locFc.sre000h0[idx] : (mr ? mr.sunMin : 0);
      const jww = locFc.jww003i0 ? locFc.jww003i0[idx] : null;
      const hh = +iso.slice(11, 13);
      dayMap.get(dk).push({ iso, hh, t, pr, sun, jww, mr });
    });

    const out = [];
    let isFirst = true;
    for (const [dk, arr] of dayMap.entries()) {
      if (arr.length < 4) continue;
      const temps = arr.map((x) => x.t).filter((v) => v !== null);
      if (!temps.length) continue;
      const rainSum = arr.reduce((s, x) => s + (x.pr || 0), 0);
      const sunH = arr.reduce((s, x) => s + (x.sun || 0), 0) / 60;
      const mid = arr.find((x) => x.hh === 13) || arr.find((x) => x.hh === 14) || arr[Math.floor(arr.length / 2)];
      const iconSvg = mid.mr ? mid.mr.iconSvg : FC.classifyWeatherIcon({
        precip: mid.pr || 0, sunMin: mid.sun || 0, temp: mid.t ?? 8, hour: mid.hh, jww: mid.jww
      });
      const pt = FC.parseCET(dk + "T12:00");
      out.push({
        dateKey: dk,
        dow: isFirst ? FC.t("today") : pt.dayLabel.split(" ")[0],
        dateShort: `${pt.d}. ${FC.t("months")[pt.m - 1]}`,
        tmin: Math.min(...temps),
        tmax: Math.max(...temps),
        rain: rainSum,
        sunH: sunH,
        iconSvg,
        inActiveModel: modelRows.some((r) => r.dateKey === dk)
      });
      isFirst = false;
    }
    return out.slice(0, 8);
  };

  FC.renderApp = function () {
    document.documentElement.setAttribute("data-theme", FC.state.theme);
    FC.disposeCharts();

    const D = FC.state.data;
    const st = FC.state;
    const locs = Object.values(D.locations);

    // Update top chrome
    document.getElementById("fc-title").textContent = FC.t("siteTitle");
    document.getElementById("fc-sub").textContent = FC.t("siteSub");
    document.getElementById("btn-lang").textContent = st.lang === "de" ? "DE · EN" : "EN · DE";
    document.getElementById("btn-theme").textContent = st.theme === "dark" ? "☀ Light" : "☾ Dark";
    document.getElementById("btn-live-refresh").textContent = FC.t("liveBtn");

    const navIds = [["nav-live", "navLive", "live"], ["nav-exp", "navExp", "explorer"], ["nav-clim", "navClim", "climate"], ["nav-rec", "navRec", "records"]];
    navIds.forEach(([id, tk, tab]) => {
      const el = document.getElementById(id);
      if (el) {
        el.textContent = FC.t(tk);
        el.href = `index.html?tab=${tab}&lang=${st.lang}&theme=${st.theme}`;
      }
    });
    document.getElementById("nav-fc").textContent = FC.t("navFc");

    if (st.mode === "compare") {
      FC.renderCompareView();
      return;
    }

    const bundle = FC.buildSiteTimeline(st.loc, st.mode);
    const { loc, rows, ch1EndIdx, dayCards, s1, s2, dT1, dT2 } = bundle;

    // Filter zoom range if a specific day card was clicked
    let startPct = 0, endPct = 100;
    let visibleRows = rows;
    if (st.selectedDay !== "all") {
      const firstIdx = rows.findIndex((r) => r.dateKey === st.selectedDay);
      let lastIdx = -1;
      rows.forEach((r, idx) => { if (r.dateKey === st.selectedDay) lastIdx = idx; });
      if (firstIdx >= 0 && lastIdx >= firstIdx) {
        startPct = (firstIdx / Math.max(1, rows.length - 1)) * 100;
        endPct = (Math.min(rows.length - 1, lastIdx + 1) / Math.max(1, rows.length - 1)) * 100;
        visibleRows = rows.slice(firstIdx, lastIdx + 1);
      } else {
        st.selectedDay = "all";
      }
    }

    // Global week min/max for proportional temperature bars on Day Cards
    const weekMin = Math.min(...dayCards.map((c) => c.tmin));
    const weekMax = Math.max(...dayCards.map((c) => c.tmax));
    const weekSpan = Math.max(1, weekMax - weekMin);

    const ch1GridTxt = s1 && s1.grid ? `ICON-CH1 (1 km): #${s1.grid.nearest_idx} (${s1.grid.nearest_hsurf_m} m, ${s1.grid.nearest_dist_m} m)` : "";
    const ch2GridTxt = s2 && s2.grid ? `ICON-CH2 (2.1 km): #${s2.grid.nearest_idx} (${s2.grid.nearest_hsurf_m} m)` : "";
    const ch1Run = D.models.icon_ch1 ? D.models.icon_ch1.ref_time_cet : "";
    const ch2Run = D.models.icon_ch2 ? D.models.icon_ch2.ref_time_cet : "";

    // Sample ~16–24 icons across visibleRows for the Hourly Weather Symbol Ribbon
    const stepRibbon = Math.max(1, Math.ceil(visibleRows.length / 20));
    const ribbonSlots = visibleRows.filter((_, idx) => idx % stepRibbon === 0);

    const root = document.getElementById("fc-main");
    root.innerHTML = `
      <!-- Location Selector & Gridpoint Metadata Card -->
      <section class="loc-bar">
        <div class="loc-top">
          <div class="loc-chips">
            ${locs.map((l) => `
              <button class="loc-chip ${st.loc === l.id ? "active" : ""}" data-loc="${l.id}">
                <span class="lc-name">${l.name}</span>
                <span class="lc-elev">${Math.round(l.elevation_m)} m ü.M. · ${l.local_point_name || ""}</span>
              </button>
            `).join("")}
          </div>
          <div class="ctrl-group">
            <button class="pill-btn ${st.mode === "seamless" ? "active" : ""}" data-mode="seamless">${FC.t("modeSeamless")}</button>
            <button class="pill-btn ${st.mode === "ch1" ? "active" : ""}" data-mode="ch1">${FC.t("modeCh1")}</button>
            <button class="pill-btn ${st.mode === "ch2" ? "active" : ""}" data-mode="ch2">${FC.t("modeCh2")}</button>
            <button class="pill-btn ${st.mode === "local" ? "active" : ""}" data-mode="local">${FC.t("modeLocal")}</button>
            <button class="pill-btn" data-mode="compare">${FC.t("modeCompare")}</button>
          </div>
        </div>
        <div class="meta-strip">
          <div>
            <span class="badge-pt">📍 ${loc.local_point_name}</span>
            <span class="badge-hd">⚡ ${ch1GridTxt}</span>
            <span>· ${ch2GridTxt}</span>
          </div>
          <div>Runs: CH1 <strong>${ch1Run}</strong> · CH2 <strong>${ch2Run}</strong></div>
        </div>
      </section>

      <!-- MeteoSwiss-App-Inspired Interactive Day Strip -->
      <section class="day-strip">
        <div class="day-card ${st.selectedDay === "all" ? "active" : ""}" data-day="all" style="justify-content:center">
          <div class="dc-dow">${FC.t("allDays")}</div>
          <div class="dc-date">${rows.length} h</div>
          <div style="font-size:1.35rem;margin:4px 0">📊</div>
          <div class="dc-temps"><span>${FC.fmt(weekMin, 0)}° .. ${FC.fmt(weekMax, 0)}°C</span></div>
          <div class="dc-sub" style="justify-content:center"><span>Zoom Reset</span></div>
        </div>
        ${dayCards.map((c) => {
          const leftPct = ((c.tmin - weekMin) / weekSpan) * 100;
          const widthPct = Math.max(10, ((c.tmax - c.tmin) / weekSpan) * 100);
          return `
            <div class="day-card ${st.selectedDay === c.dateKey ? "active" : ""}" data-day="${c.dateKey}">
              <div class="dc-dow">${c.dow}</div>
              <div class="dc-date">${c.dateShort}</div>
              <div class="dc-icon">${c.iconSvg}</div>
              <div class="dc-temps">
                <span class="dc-tmin">${FC.fmt(c.tmin, 0)}°</span>
                <span>${FC.fmt(c.tmax, 0)}°</span>
              </div>
              <div class="dc-bar-track"><div class="dc-bar-fill" style="left:${leftPct.toFixed(1)}%;width:${widthPct.toFixed(1)}%"></div></div>
              <div class="dc-sub">
                <span>☀ ${c.sunH.toFixed(1)}h</span>
                <span class="dc-rain">${c.rain >= 0.1 ? "💧" + c.rain.toFixed(1) : "0 mm"}</span>
              </div>
            </div>
          `;
        }).join("")}
      </section>

      <!-- Layer Toggles -->
      <section class="ctrl-bar">
        <div class="ctrl-group">
          <span class="ctrl-lbl">${FC.t("layersLbl")}</span>
          <label class="chk-pill"><input type="checkbox" id="chk-point" ${st.showPoint ? "checked" : ""}><span>${FC.t("lyrPoint")}</span></label>
          <label class="chk-pill"><input type="checkbox" id="chk-ch1" ${st.showCh1 ? "checked" : ""}><span>${FC.t("lyrCh1")}</span></label>
          <label class="chk-pill"><input type="checkbox" id="chk-ch2" ${st.showCh2 ? "checked" : ""}><span>${FC.t("lyrCh2")}</span></label>
          <label class="chk-pill"><input type="checkbox" id="chk-spread" ${st.showSpread ? "checked" : ""}><span>${FC.t("lyrSpread")}</span></label>
          <label class="chk-pill"><input type="checkbox" id="chk-spag" ${st.showSpaghetti ? "checked" : ""}><span>${FC.t("lyrSpaghetti")}</span></label>
          <label class="chk-pill"><input type="checkbox" id="chk-lapse" ${st.lapseAdj ? "checked" : ""}><span>${FC.t("lyrLapse")}</span></label>
        </div>
      </section>

      <!-- Sticky Synchronized Hourly Readout Bar -->
      <section id="fc-readout" class="readout-bar">
        <span style="color:var(--text-muted)">${FC.t("hoverHint")}</span>
      </section>

      <!-- Card 1: Weather Ribbon + Sunshine + Temperature Plume -->
      <section class="fc-card">
        <div class="fc-card-head">
          <div>
            <div class="fc-card-title">🌡 ${FC.t("tempTitle")}</div>
            <div class="fc-card-sub">${FC.t("tempSub")}${st.lapseAdj && Math.abs(dT1) > 0.05 ? ` · ΔT(CH1)=${dT1 >= 0 ? "+" : ""}${dT1.toFixed(1)}°C, ΔT(CH2)=${dT2 >= 0 ? "+" : ""}${dT2.toFixed(1)}°C` : ""}</div>
          </div>
        </div>
        <div class="wx-ribbon" id="wx-ribbon">
          ${ribbonSlots.map((r) => `<div class="wx-slot" title="${r.dayLabel} ${r.shortTime}">${r.iconSvg}<span>${r.shortTime.slice(0, 2)}h</span></div>`).join("")}
        </div>
        <div id="echart-temp" class="echart-temp"></div>
      </section>

      <!-- Card 2: Precipitation Phase, Ensemble Plume & Probability -->
      <section class="fc-card">
        <div class="fc-card-head">
          <div>
            <div class="fc-card-title">🌧 ${FC.t("precipTitle")}</div>
            <div class="fc-card-sub">${FC.t("precipSub")}</div>
          </div>
        </div>
        <div id="echart-precip" class="echart-precip"></div>
      </section>

      <!-- Card 3: Wind, Gusts & Directional Arrows -->
      <section class="fc-card">
        <div class="fc-card-head">
          <div>
            <div class="fc-card-title">💨 ${FC.t("windTitle")}</div>
            <div class="fc-card-sub">${FC.t("windSub")}</div>
          </div>
        </div>
        <div id="echart-wind" class="echart-wind"></div>
      </section>

      <!-- Card 4: Tabbed Alpine Levels / Clouds / Pressure / Daily Table -->
      <section class="fc-card">
        <div class="fc-card-head">
          <div class="sub-tabs">
            <button class="pill-btn ${st.detailTab === "levels" ? "active" : ""}" data-dtab="levels">${FC.t("detailLevels")}</button>
            <button class="pill-btn ${st.detailTab === "clouds" ? "active" : ""}" data-dtab="clouds">${FC.t("detailClouds")}</button>
            <button class="pill-btn ${st.detailTab === "press" ? "active" : ""}" data-dtab="press">${FC.t("detailPress")}</button>
            <button class="pill-btn ${st.detailTab === "table" ? "active" : ""}" data-dtab="table">${FC.t("detailTable")}</button>
          </div>
        </div>
        <div id="detail-body">
          ${st.detailTab === "table" ? `<div id="fc-daily-tbl" class="table-wrap"></div>` : `<div id="echart-detail" class="echart-detail"></div>`}
        </div>
      </section>
    `;

    // Wire events
    root.querySelectorAll("[data-loc]").forEach((b) => {
      b.onclick = () => { st.loc = b.getAttribute("data-loc"); FC.syncUrl(); FC.renderApp(); };
    });
    root.querySelectorAll("[data-mode]").forEach((b) => {
      b.onclick = () => {
        st.mode = b.getAttribute("data-mode");
        st.selectedDay = "all";
        FC.syncUrl();
        FC.renderApp();
      };
    });
    root.querySelectorAll("[data-day]").forEach((c) => {
      c.onclick = () => {
        const dk = c.getAttribute("data-day");
        if (dk !== "all" && !rows.some((r) => r.dateKey === dk)) {
          // Extended day 6..9 clicked -> automatically switch to 9-day local mode!
          st.mode = "local";
        }
        st.selectedDay = st.selectedDay === dk ? "all" : dk;
        FC.renderApp();
      };
    });
    root.querySelectorAll("[data-dtab]").forEach((b) => {
      b.onclick = () => { st.detailTab = b.getAttribute("data-dtab"); FC.renderApp(); };
    });

    const bindChk = (id, prop) => {
      const el = document.getElementById(id);
      if (el) el.onchange = () => { st[prop] = el.checked; FC.renderApp(); };
    };
    bindChk("chk-point", "showPoint");
    bindChk("chk-ch1", "showCh1");
    bindChk("chk-ch2", "showCh2");
    bindChk("chk-spread", "showSpread");
    bindChk("chk-spag", "showSpaghetti");
    bindChk("chk-lapse", "lapseAdj");

    FC.drawTempChart(rows, ch1EndIdx, startPct, endPct);
    FC.drawPrecipChart(rows, ch1EndIdx, startPct, endPct);
    FC.drawWindChart(rows, ch1EndIdx, startPct, endPct);
    if (st.detailTab === "table") FC.renderDigestTable(dayCards, loc);
    else FC.drawDetailChart(rows, loc, startPct, endPct);

    echarts.connect("fcGroup");
  };

  FC.makeTimeAxis = function (rows, cc, showLabels) {
    return {
      type: "category",
      data: rows.map((r) => `${r.dayLabel} ${r.shortTime}`),
      axisLine: { lineStyle: { color: cc.border } },
      axisLabel: {
        show: showLabels,
        color: cc.muted,
        fontSize: 10,
        interval: (idx) => {
          const hh = rows[idx].hh;
          if (rows.length <= 40) return hh % 3 === 0;
          return hh === 0 || hh === 12;
        },
        formatter: (_, idx) => {
          const r = rows[idx];
          if (!r) return "";
          return r.hh === 0 ? `{day|${r.dayLabel.split(" ").slice(0, 2).join(" ")}}` : `${String(r.hh).padStart(2, "0")}h`;
        },
        rich: { day: { fontWeight: "bold", color: cc.text, fontSize: 10.5 } }
      },
      splitLine: {
        show: true,
        interval: (idx) => rows[idx] && rows[idx].hh === 0,
        lineStyle: { color: cc.midnight, type: "dashed", width: 1 }
      }
    };
  };

  // Band helper using ECharts custom polygon so negative temperatures never glitch with stacked series!
  FC.makeBandSeries = function (name, lowArr, highArr, fillStyle, zLevel) {
    const pts = lowArr.map((lo, idx) => [idx, lo, highArr[idx]]);
    return {
      name: name,
      type: "custom",
      silent: true,
      z: zLevel || 1,
      tooltip: { show: false },
      renderItem: function (params, api) {
        if (params.dataIndex !== 0) return null;
        const upper = [];
        const lower = [];
        const start = params.coordSys.x;
        for (let i = 0; i < pts.length; i++) {
          const lo = pts[i][1], hi = pts[i][2];
          if (lo === null || hi === null || lo === undefined || hi === undefined) continue;
          const pHi = api.coord([i, hi]);
          const pLo = api.coord([i, lo]);
          upper.push(pHi);
          lower.unshift(pLo);
        }
        if (upper.length < 2) return null;
        return {
          type: "polygon",
          shape: { points: upper.concat(lower) },
          style: { fill: fillStyle },
          clipPath: {
            type: "rect",
            shape: { x: start, y: params.coordSys.y, width: params.coordSys.width, height: params.coordSys.height }
          }
        };
      },
      data: pts
    };
  };

  FC.updateReadout = function (r) {
    const el = document.getElementById("fc-readout");
    if (!el || !r) return;
    el.innerHTML = `
      <div style="display:flex;align-items:center;gap:8px">
        <span style="width:24px;height:24px;display:inline-block">${r.iconSvg}</span>
        <strong>${r.dayLabel} · ${r.shortTime} CET</strong>
      </div>
      <div class="ro-items">
        <span class="ro-item">📍 Punkt: <strong style="color:#fbbf24">${FC.fmt(r.pTemp, 1)} °C</strong></span>
        <span class="ro-item">⚡ CH1 (1km): <strong style="color:#34d399">${FC.fmt(r.tCh1, 1)} °C</strong></span>
        <span class="ro-item">CH2 (2.1km): <strong style="color:#38bdf8">${FC.fmt(r.tCh2, 1)} °C</strong> <small>[${FC.fmt(r.tP10, 1)}..${FC.fmt(r.tP90, 1)}]</small></span>
        <span class="ro-item">💧 ${FC.fmt(r.prMed, 1)} mm/h <small>(PoP ${FC.fmt(r.pop, 0)}%)</small></span>
        <span class="ro-item">💨 ${FC.fmt(r.windMed, 0)} / Böe <strong>${FC.fmt(r.gustMed, 0)} km/h</strong></span>
        <span class="ro-item">❄ Grenze: <strong>${FC.fmt(r.snowlmt, 0)} m</strong></span>
      </div>
    `;
  };

  FC.drawTempChart = function (rows, ch1EndIdx, startPct, endPct) {
    const chart = FC.initChart("echart-temp", "fcGroup");
    if (!chart) return;
    const cc = FC.chartColors();
    const st = FC.state;

    const series = [];

    // Sunshine min/h subtle golden bars on right axis
    series.push({
      name: FC.t("sunLbl"),
      type: "bar",
      yAxisIndex: 1,
      data: rows.map((r) => r.sunMin),
      barMaxWidth: 8,
      itemStyle: { color: "rgba(251, 191, 36, 0.24)", borderRadius: [2, 2, 0, 0] },
      z: 0
    });

    if (st.showSpread) {
      series.push(FC.makeBandSeries("P10–P90", rows.map((r) => r.tP10), rows.map((r) => r.tP90), cc.plumeOuter, 1));
      if (rows.some((r) => r.tP25 !== null)) {
        series.push(FC.makeBandSeries("P25–P75", rows.map((r) => r.tP25), rows.map((r) => r.tP75), cc.plumeInner, 2));
      }
    }

    if (st.showSpaghetti) {
      const maxM = Math.max(0, ...rows.map((r) => r.tMembers.length));
      for (let m = 0; m < maxM; m++) {
        series.push({
          name: `Mem ${m}`,
          type: "line",
          data: rows.map((r) => (r.tMembers[m] !== undefined ? r.tMembers[m] : null)),
          showSymbol: false,
          lineStyle: { width: 0.8, color: cc.dark ? "rgba(148,163,184,0.28)" : "rgba(100,116,139,0.28)" },
          tooltip: { show: false },
          z: 2
        });
      }
    }

    if (st.showCh2 && st.mode !== "ch1" && st.mode !== "local") {
      series.push({
        name: "ICON-CH2 (2.1 km Med)",
        type: "line",
        data: rows.map((r) => r.tCh2),
        showSymbol: false,
        lineStyle: { width: 2.2, color: "#38bdf8" },
        itemStyle: { color: "#38bdf8" },
        z: 5
      });
    }

    if (st.showCh1 && st.mode !== "ch2" && st.mode !== "local") {
      const markLine = ch1EndIdx > 0 && ch1EndIdx < rows.length - 2 ? {
        symbol: "none",
        silent: true,
        lineStyle: { color: "#34d399", type: "dotted", width: 1.5 },
        label: { formatter: "1.0 km CH1 (33h)", color: "#34d399", fontSize: 10, position: "insideEndTop" },
        data: [{ xAxis: ch1EndIdx }]
      } : undefined;

      series.push({
        name: "ICON-CH1 (1.0 km Med)",
        type: "line",
        data: rows.map((r) => r.tCh1),
        showSymbol: false,
        lineStyle: { width: 2.8, color: "#34d399" },
        itemStyle: { color: "#34d399" },
        markLine,
        z: 6
      });
    }

    if (st.showPoint) {
      series.push({
        name: FC.t("pointFc"),
        type: "line",
        data: rows.map((r) => r.pTemp),
        showSymbol: false,
        lineStyle: { width: 2.6, color: "#fbbf24" },
        itemStyle: { color: "#fbbf24" },
        markLine: {
          symbol: "none",
          silent: true,
          lineStyle: { color: "rgba(96,165,250,0.55)", type: "dashed", width: 1 },
          label: { formatter: "0 °C", color: "#60a5fa", fontSize: 10 },
          data: [{ yAxis: 0 }]
        },
        z: 7
      });
    }

    chart.setOption({
      backgroundColor: "transparent",
      tooltip: { trigger: "axis", backgroundColor: cc.tipBg, borderColor: cc.border, textStyle: { color: cc.text, fontSize: 11.5 } },
      legend: { top: 0, textStyle: { color: cc.text, fontSize: 11 }, data: [FC.t("pointFc"), "ICON-CH1 (1.0 km Med)", "ICON-CH2 (2.1 km Med)", FC.t("sunLbl")] },
      grid: { left: 50, right: 48, top: 32, bottom: 28 },
      xAxis: FC.makeTimeAxis(rows, cc, true),
      yAxis: [
        { type: "value", name: "°C", scale: true, axisLabel: { color: cc.muted, fontSize: 10 }, splitLine: { lineStyle: { color: cc.grid } } },
        { type: "value", name: "min/h", min: 0, max: 60, interval: 30, axisLabel: { color: cc.muted, fontSize: 9 }, splitLine: { show: false } }
      ],
      dataZoom: [{ type: "inside", start: startPct, end: endPct }],
      series
    });

    chart.on("updateAxisPointer", (ev) => {
      const di = ev.axesInfo && ev.axesInfo[0] ? ev.axesInfo[0].value : null;
      if (di !== null && rows[di]) FC.updateReadout(rows[di]);
    });
  };

  FC.drawPrecipChart = function (rows, ch1EndIdx, startPct, endPct) {
    const chart = FC.initChart("echart-precip", "fcGroup");
    if (!chart) return;
    const cc = FC.chartColors();
    const st = FC.state;

    const series = [];
    if (st.showSpread) {
      series.push(FC.makeBandSeries("P10–P90", rows.map((r) => r.prP10 ?? 0), rows.map((r) => r.prP90 ?? 0), "rgba(59,130,246,0.16)", 1));
    }

    series.push(
      { name: FC.t("rainLbl") + " (mm/h)", type: "bar", stack: "ph", data: rows.map((r) => r.rain1h), itemStyle: { color: "#3b82f6" }, z: 3 },
      { name: FC.t("snowLbl") + " (mm/h)", type: "bar", stack: "ph", data: rows.map((r) => r.snow1h), itemStyle: { color: "#22d3ee" }, z: 3 },
      { name: FC.t("sleetLbl") + " (mm/h)", type: "bar", stack: "ph", data: rows.map((r) => r.grau1h), itemStyle: { color: "#c084fc" }, z: 3 }
    );

    if (st.showPoint) {
      series.push({
        name: FC.t("pointFc") + " (mm/h)",
        type: "line",
        data: rows.map((r) => r.pRain),
        showSymbol: false,
        lineStyle: { width: 1.8, color: "#fbbf24", type: "dashed" },
        itemStyle: { color: "#fbbf24" },
        z: 5
      });
    }

    series.push({
      name: FC.t("popLbl") + " (%)",
      type: "line",
      yAxisIndex: 1,
      step: "middle",
      data: rows.map((r) => r.pop),
      showSymbol: false,
      lineStyle: { width: 1.4, color: "#94a3b8" },
      areaStyle: { color: "rgba(148,163,184,0.08)" },
      itemStyle: { color: "#94a3b8" },
      z: 2
    });

    const prLegend = [
      FC.t("rainLbl") + " (mm/h)",
      FC.t("snowLbl") + " (mm/h)",
      FC.t("sleetLbl") + " (mm/h)",
      FC.t("pointFc") + " (mm/h)",
      FC.t("popLbl") + " (%)"
    ];
    chart.setOption({
      backgroundColor: "transparent",
      tooltip: { trigger: "axis", backgroundColor: cc.tipBg, borderColor: cc.border, textStyle: { color: cc.text, fontSize: 11.5 } },
      legend: { top: 0, textStyle: { color: cc.text, fontSize: 11 }, data: prLegend },
      grid: { left: 50, right: 48, top: 32, bottom: 28 },
      xAxis: FC.makeTimeAxis(rows, cc, true),
      yAxis: [
        { type: "value", name: "mm/h", min: 0, max: (v) => Math.max(2.0, +(v.max * 1.15).toFixed(1)), axisLabel: { color: cc.muted, fontSize: 10 }, splitLine: { lineStyle: { color: cc.grid } } },
        { type: "value", name: "PoP %", min: 0, max: 100, interval: 50, axisLabel: { color: cc.muted, fontSize: 9 }, splitLine: { show: false } }
      ],
      dataZoom: [{ type: "inside", start: startPct, end: endPct }],
      series
    });
  };

  FC.drawWindChart = function (rows, ch1EndIdx, startPct, endPct) {
    const chart = FC.initChart("echart-wind", "fcGroup");
    if (!chart) return;
    const cc = FC.chartColors();
    const st = FC.state;

    const maxG = Math.max(35, ...rows.map((r) => Math.max(r.gustP90 || 0, r.gustMed || 0, r.pGust || 0)));
    const arrowY = Math.ceil(maxG * 1.08);
    const arrowStep = rows.length <= 40 ? 1 : 3;

    // Meteorological wind blows FROM wdir -> arrow points toward (wdir + 180)
    const arrowData = rows.map((r, idx) => {
      if (idx % arrowStep !== 0 || r.wdir === null || r.wdir === undefined) return null;
      return { value: [idx, arrowY], symbolRotate: -(r.wdir + 180) };
    }).filter(Boolean);

    const series = [];
    if (st.showSpread && rows.some((r) => r.gustP10 !== null)) {
      series.push(FC.makeBandSeries("Gust P10–P90", rows.map((r) => r.gustP10), rows.map((r) => r.gustP90), "rgba(251,191,36,0.16)", 1));
    }

    series.push(
      {
        name: FC.t("windLbl") + " (km/h)",
        type: "line",
        data: rows.map((r) => r.windMed),
        showSymbol: false,
        areaStyle: { color: "rgba(52,211,153,0.16)" },
        lineStyle: { width: 2.2, color: "#34d399" },
        itemStyle: { color: "#34d399" },
        z: 4
      },
      {
        name: FC.t("gustLbl") + " (km/h)",
        type: "line",
        data: rows.map((r) => r.gustMed),
        showSymbol: false,
        lineStyle: { width: 2.2, color: "#f97316" },
        itemStyle: { color: "#f97316" },
        z: 5
      },
      {
        name: "Dir",
        type: "scatter",
        data: arrowData,
        symbol: "path://M0,-8 L5,6 L0,3 L-5,6 Z",
        symbolSize: 10,
        itemStyle: { color: cc.muted },
        tooltip: { show: false },
        z: 6
      }
    );

    if (st.showPoint) {
      series.push({
        name: FC.t("pointFc") + " Böe",
        type: "line",
        data: rows.map((r) => r.pGust),
        showSymbol: false,
        lineStyle: { width: 1.6, type: "dashed", color: "#fbbf24" },
        itemStyle: { color: "#fbbf24" },
        z: 6
      });
    }

    const wLegend = [FC.t("windLbl") + " (km/h)", FC.t("gustLbl") + " (km/h)", FC.t("pointFc") + " Böe"];
    chart.setOption({
      backgroundColor: "transparent",
      tooltip: { trigger: "axis", backgroundColor: cc.tipBg, borderColor: cc.border, textStyle: { color: cc.text, fontSize: 11.5 } },
      legend: { top: 0, textStyle: { color: cc.text, fontSize: 11 }, data: wLegend },
      grid: { left: 50, right: 48, top: 32, bottom: 48 },
      xAxis: FC.makeTimeAxis(rows, cc, true),
      yAxis: { type: "value", name: "km/h", min: 0, max: Math.ceil(arrowY * 1.08), axisLabel: { color: cc.muted, fontSize: 10 }, splitLine: { lineStyle: { color: cc.grid } } },
      dataZoom: [
        { type: "inside", start: startPct, end: endPct },
        { type: "slider", height: 18, bottom: 6, start: startPct, end: endPct, borderColor: cc.border, textStyle: { color: cc.muted } }
      ],
      series
    });
  };

  FC.drawDetailChart = function (rows, loc, startPct, endPct) {
    const chart = FC.initChart("echart-detail", "fcGroup");
    if (!chart) return;
    const cc = FC.chartColors();
    const tab = FC.state.detailTab;

    if (tab === "levels") {
      const series = [];
      if (FC.state.showSpread && rows.some((r) => r.snowlmtP10 !== null)) {
        series.push(FC.makeBandSeries("Snow P10–P90", rows.map((r) => r.snowlmtP10), rows.map((r) => r.snowlmtP90), "rgba(34,211,238,0.16)", 1));
      }
      series.push(
        {
          name: FC.t("snowLimit") + " (m)",
          type: "line",
          data: rows.map((r) => r.snowlmt),
          showSymbol: false,
          lineStyle: { width: 2.5, color: "#22d3ee" },
          itemStyle: { color: "#22d3ee" },
          markLine: {
            symbol: "none",
            silent: true,
            lineStyle: { color: "#ef4444", type: "dashed", width: 1.8 },
            label: { formatter: `${FC.t("siteElevLine")}: ${Math.round(loc.elevation_m)} m`, color: "#f87171", fontSize: 10.5, position: "insideStartTop" },
            data: [{ yAxis: Math.round(loc.elevation_m) }]
          },
          z: 5
        },
        {
          name: FC.t("zeroIso") + " (m)",
          type: "line",
          data: rows.map((r) => r.hzero),
          showSymbol: false,
          lineStyle: { width: 2, type: "dashed", color: "#fbbf24" },
          itemStyle: { color: "#fbbf24" },
          z: 4
        }
      );
      chart.setOption({
        backgroundColor: "transparent",
        tooltip: { trigger: "axis", backgroundColor: cc.tipBg, borderColor: cc.border, textStyle: { color: cc.text, fontSize: 11.5 } },
        legend: { top: 0, textStyle: { color: cc.text, fontSize: 11 } },
        grid: { left: 54, right: 48, top: 32, bottom: 28 },
        xAxis: FC.makeTimeAxis(rows, cc, true),
        yAxis: { type: "value", name: "m ü.M.", scale: true, axisLabel: { color: cc.muted, fontSize: 10 }, splitLine: { lineStyle: { color: cc.grid } } },
        dataZoom: [{ type: "inside", start: startPct, end: endPct }],
        series
      });
    } else if (tab === "clouds") {
      chart.setOption({
        backgroundColor: "transparent",
        tooltip: { trigger: "axis", backgroundColor: cc.tipBg, borderColor: cc.border, textStyle: { color: cc.text, fontSize: 11.5 } },
        legend: { top: 0, textStyle: { color: cc.text, fontSize: 11 } },
        grid: { left: 50, right: 48, top: 32, bottom: 28 },
        xAxis: FC.makeTimeAxis(rows, cc, true),
        yAxis: [
          { type: "value", name: "Cloud %", min: 0, max: 100, axisLabel: { color: cc.muted, fontSize: 10 }, splitLine: { lineStyle: { color: cc.grid } } },
          { type: "value", name: "Vis km", min: 0, max: 80, axisLabel: { color: cc.muted, fontSize: 9 }, splitLine: { show: false } }
        ],
        dataZoom: [{ type: "inside", start: startPct, end: endPct }],
        series: [
          { name: "Low Cloud (CLCL %)", type: "line", data: rows.map((r) => r.clcl), showSymbol: false, areaStyle: { opacity: 0.22 }, lineStyle: { width: 1.6, color: "#64748b" }, itemStyle: { color: "#64748b" } },
          { name: "Mid Cloud (CLCM %)", type: "line", data: rows.map((r) => r.clcm), showSymbol: false, areaStyle: { opacity: 0.16 }, lineStyle: { width: 1.6, color: "#94a3b8" }, itemStyle: { color: "#94a3b8" } },
          { name: "High Cloud (CLCH %)", type: "line", data: rows.map((r) => r.clch), showSymbol: false, lineStyle: { width: 1.6, type: "dashed", color: "#cbd5e1" }, itemStyle: { color: "#cbd5e1" } },
          { name: "Visibility (km)", type: "line", yAxisIndex: 1, data: rows.map((r) => r.visKm), showSymbol: false, lineStyle: { width: 2, color: "#34d399" }, itemStyle: { color: "#34d399" } }
        ]
      });
    } else if (tab === "press") {
      const series = [];
      const maxM = Math.max(0, ...rows.map((r) => r.pMembers.length));
      for (let m = 0; m < maxM; m++) {
        series.push({
          name: `M${m}`,
          type: "line",
          data: rows.map((r) => (r.pMembers[m] !== undefined ? r.pMembers[m] : null)),
          showSymbol: false,
          lineStyle: { width: 1, color: "rgba(192,132,252,0.28)" },
          tooltip: { show: false }
        });
      }
      series.push({
        name: "PMSL Ensemble Median (hPa)",
        type: "line",
        data: rows.map((r) => r.pmslMed),
        showSymbol: false,
        lineStyle: { width: 2.8, color: "#c084fc" },
        itemStyle: { color: "#c084fc" }
      });
      chart.setOption({
        backgroundColor: "transparent",
        tooltip: { trigger: "axis", backgroundColor: cc.tipBg, borderColor: cc.border, textStyle: { color: cc.text, fontSize: 11.5 } },
        legend: { top: 0, textStyle: { color: cc.text, fontSize: 11 }, data: ["PMSL Ensemble Median (hPa)"] },
        grid: { left: 54, right: 48, top: 32, bottom: 28 },
        xAxis: FC.makeTimeAxis(rows, cc, true),
        yAxis: { type: "value", name: "hPa", scale: true, axisLabel: { color: cc.muted, fontSize: 10 }, splitLine: { lineStyle: { color: cc.grid } } },
        dataZoom: [{ type: "inside", start: startPct, end: endPct }],
        series
      });
    }
  };

  FC.renderDigestTable = function (dayCards, loc) {
    const wrap = document.getElementById("fc-daily-tbl");
    if (!wrap) return;
    wrap.innerHTML = `
      <table class="fc-tbl">
        <thead><tr><th>Tag / Date (${loc.short_name || loc.name})</th><th>Wetter</th><th>Temp Min</th><th>Temp Max</th><th>Sonne (h)</th><th>Niederschlag (mm)</th></tr></thead>
        <tbody>
          ${dayCards.map((c) => `
            <tr>
              <td><strong>${c.dow} · ${c.dateShort}</strong></td>
              <td style="text-align:right"><span style="display:inline-block;width:24px;height:24px;vertical-align:middle">${c.iconSvg}</span></td>
              <td style="color:var(--accent);font-weight:600">${FC.fmt(c.tmin, 1)} °C</td>
              <td style="color:var(--red);font-weight:700">${FC.fmt(c.tmax, 1)} °C</td>
              <td>${FC.fmt(c.sunH, 1)} h</td>
              <td style="font-weight:600">${FC.fmt(c.rain, 1)} mm</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    `;
  };

  FC.renderCompareView = function () {
    const st = FC.state;
    const D = st.data;
    const locs = Object.values(D.locations);
    const bA = FC.buildSiteTimeline(st.cmpA, "seamless");
    const bB = FC.buildSiteTimeline(st.cmpB, "seamless");
    const cc = FC.chartColors();

    const root = document.getElementById("fc-main");
    root.innerHTML = `
      <section class="loc-bar">
        <div class="loc-top">
          <div class="ctrl-group">
            <span class="ctrl-lbl">${FC.t("cmpLeft")}</span>
            <select id="sel-cmp-a" class="inp-sel">
              ${locs.map((l) => `<option value="${l.id}" ${st.cmpA === l.id ? "selected" : ""}>${l.name} (${Math.round(l.elevation_m)} m)</option>`).join("")}
            </select>
            <span class="ctrl-lbl" style="margin-left:10px">${FC.t("cmpRight")}</span>
            <select id="sel-cmp-b" class="inp-sel">
              ${locs.map((l) => `<option value="${l.id}" ${st.cmpB === l.id ? "selected" : ""}>${l.name} (${Math.round(l.elevation_m)} m)</option>`).join("")}
            </select>
          </div>
          <div class="ctrl-group">
            <button class="pill-btn" id="btn-exit-cmp">← Einzelstandort-Ansicht</button>
          </div>
        </div>
      </section>

      <section class="fc-card">
        <div class="fc-card-head"><div class="fc-card-title">🌡 Temperatur- &amp; Punktprognose-Vergleich (°C)</div></div>
        <div id="cmp-temp" class="echart-temp"></div>
      </section>

      <div class="compare-grid">
        <section class="fc-card">
          <div class="fc-card-head"><div class="fc-card-title">🌧 Stundenniederschlag (mm/h)</div></div>
          <div id="cmp-rain" class="echart-precip"></div>
        </section>
        <section class="fc-card">
          <div class="fc-card-head"><div class="fc-card-title">💨 Böenspitzen (km/h) &amp; Schneefallgrenze</div></div>
          <div id="cmp-wind" class="echart-precip"></div>
        </section>
      </div>
    `;

    document.getElementById("sel-cmp-a").onchange = (e) => { st.cmpA = e.target.value; FC.renderCompareView(); };
    document.getElementById("sel-cmp-b").onchange = (e) => { st.cmpB = e.target.value; FC.renderCompareView(); };
    document.getElementById("btn-exit-cmp").onclick = () => { st.mode = "seamless"; FC.renderApp(); };

    const nA = bA.loc.short_name || bA.loc.name;
    const nB = bB.loc.short_name || bB.loc.name;

    const cT = FC.initChart("cmp-temp", "cmpG");
    cT.setOption({
      backgroundColor: "transparent",
      tooltip: { trigger: "axis", backgroundColor: cc.tipBg, borderColor: cc.border, textStyle: { color: cc.text } },
      legend: { top: 0, textStyle: { color: cc.text, fontSize: 11 } },
      grid: { left: 50, right: 28, top: 34, bottom: 28 },
      xAxis: FC.makeTimeAxis(bA.rows, cc, true),
      yAxis: { type: "value", name: "°C", scale: true, axisLabel: { color: cc.muted }, splitLine: { lineStyle: { color: cc.grid } } },
      dataZoom: [{ type: "inside" }],
      series: [
        FC.makeBandSeries(nA + " P10–P90", bA.rows.map((r) => r.tP10), bA.rows.map((r) => r.tP90), "rgba(56,189,248,0.14)", 1),
        FC.makeBandSeries(nB + " P10–P90", bB.rows.map((r) => r.tP10), bB.rows.map((r) => r.tP90), "rgba(251,191,36,0.14)", 1),
        { name: `${nA} (Ensemble)`, type: "line", data: bA.rows.map((r) => r.tMed), showSymbol: false, lineStyle: { width: 2.5, color: "#38bdf8" }, itemStyle: { color: "#38bdf8" } },
        { name: `${nA} (Punkt)`, type: "line", data: bA.rows.map((r) => r.pTemp), showSymbol: false, lineStyle: { width: 1.8, type: "dashed", color: "#7dd3fc" }, itemStyle: { color: "#7dd3fc" } },
        { name: `${nB} (Ensemble)`, type: "line", data: bB.rows.map((r) => r.tMed), showSymbol: false, lineStyle: { width: 2.5, color: "#fbbf24" }, itemStyle: { color: "#fbbf24" } },
        { name: `${nB} (Punkt)`, type: "line", data: bB.rows.map((r) => r.pTemp), showSymbol: false, lineStyle: { width: 1.8, type: "dashed", color: "#fde68a" }, itemStyle: { color: "#fde68a" } }
      ]
    });

    const cR = FC.initChart("cmp-rain", "cmpG");
    cR.setOption({
      backgroundColor: "transparent",
      tooltip: { trigger: "axis", backgroundColor: cc.tipBg, borderColor: cc.border, textStyle: { color: cc.text } },
      legend: { top: 0, textStyle: { color: cc.text, fontSize: 11 } },
      grid: { left: 48, right: 20, top: 34, bottom: 28 },
      xAxis: FC.makeTimeAxis(bA.rows, cc, true),
      yAxis: { type: "value", name: "mm/h", min: 0, max: (v) => Math.max(2.0, +(v.max * 1.15).toFixed(1)), axisLabel: { color: cc.muted }, splitLine: { lineStyle: { color: cc.grid } } },
      dataZoom: [{ type: "inside" }],
      series: [
        { name: nA, type: "bar", data: bA.rows.map((r) => r.prMed), itemStyle: { color: "#38bdf8" } },
        { name: nB, type: "bar", data: bB.rows.map((r) => r.prMed), itemStyle: { color: "#fbbf24" } }
      ]
    });

    const cW = FC.initChart("cmp-wind", "cmpG");
    cW.setOption({
      backgroundColor: "transparent",
      tooltip: { trigger: "axis", backgroundColor: cc.tipBg, borderColor: cc.border, textStyle: { color: cc.text } },
      legend: { top: 0, textStyle: { color: cc.text, fontSize: 11 } },
      grid: { left: 48, right: 20, top: 34, bottom: 28 },
      xAxis: FC.makeTimeAxis(bA.rows, cc, true),
      yAxis: { type: "value", name: "km/h", min: 0, axisLabel: { color: cc.muted }, splitLine: { lineStyle: { color: cc.grid } } },
      dataZoom: [{ type: "inside" }],
      series: [
        { name: `${nA} Böen`, type: "line", data: bA.rows.map((r) => r.gustMed), showSymbol: false, lineStyle: { width: 2.2, color: "#38bdf8" }, itemStyle: { color: "#38bdf8" } },
        { name: `${nB} Böen`, type: "line", data: bB.rows.map((r) => r.gustMed), showSymbol: false, lineStyle: { width: 2.2, color: "#fbbf24" }, itemStyle: { color: "#fbbf24" } }
      ]
    });
    echarts.connect("cmpG");
  };

  // Live in-browser refresh via Open-Meteo MeteoSwiss ICON-CH1 + ICON-CH2 + Ensemble APIs (keeps page fresh anytime!)
  FC.refreshLiveFromAPI = async function () {
    const btn = document.getElementById("btn-live-refresh");
    if (btn) btn.textContent = FC.t("liveFetching");
    try {
      const D = FC.state.data;
      const locKeys = Object.keys(D.locations);
      const lats = locKeys.map((k) => D.locations[k].lat).join(",");
      const lons = locKeys.map((k) => D.locations[k].lon).join(",");
      const elevs = locKeys.map((k) => D.locations[k].elevation_m).join(",");

      const detUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lats}&longitude=${lons}&elevation=${elevs}&models=meteoswiss_icon_ch1,meteoswiss_icon_ch2,meteoswiss_icon_seamless&hourly=temperature_2m,dew_point_2m,precipitation,snowfall,weather_code,cloud_cover,cloud_cover_low,cloud_cover_mid,cloud_cover_high,visibility,sunshine_duration,wind_speed_10m,wind_gusts_10m,wind_direction_10m,pressure_msl,freezing_level_height,snowfall_height&timezone=Europe%2FZurich&forecast_days=8`;
      const detArr = await fetch(detUrl).then((r) => r.json());
      const items = Array.isArray(detArr) ? detArr : [detArr];

      const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ") + " Live";
      items.forEach((it, idx) => {
        const lk = locKeys[idx];
        const h = it.hourly || {};
        const times = (h.time || []).map((t) => t + ":00+01:00");
        // Update seamless local point forecast with fresh elevation-corrected MeteoSwiss seamless run!
        if (D.local_forecast && D.local_forecast.sites && D.local_forecast.sites[lk]) {
          const lf = D.local_forecast.sites[lk];
          lf.times_cet = times;
          lf.tre200h0 = h.temperature_2m_meteoswiss_icon_seamless || lf.tre200h0;
          lf.rre150h0 = h.precipitation_meteoswiss_icon_seamless || lf.rre150h0;
          lf.fu3010h0 = h.wind_speed_10m_meteoswiss_icon_seamless || lf.fu3010h0;
          lf.fu3010h1 = h.wind_gusts_10m_meteoswiss_icon_seamless || lf.fu3010h1;
          lf.dkl010h0 = h.wind_direction_10m_meteoswiss_icon_seamless || lf.dkl010h0;
          lf.sre000h0 = (h.sunshine_duration_meteoswiss_icon_seamless || []).map((s) => (s !== null ? +(s / 60).toFixed(1) : null));
          lf.zprfr0hs = h.freezing_level_height_meteoswiss_icon_seamless || lf.zprfr0hs;
        }
      });
      if (D.models.icon_ch1) D.models.icon_ch1.ref_time_cet = nowStr;
      FC.renderApp();
    } catch (err) {
      console.error("Live API refresh error:", err);
    } finally {
      if (btn) btn.textContent = FC.t("liveBtn");
    }
  };

  FC.syncUrl = function () {
    try {
      const u = new URL(window.location.href);
      u.searchParams.set("loc", FC.state.loc);
      u.searchParams.set("mode", FC.state.mode);
      u.searchParams.set("lang", FC.state.lang);
      u.searchParams.set("theme", FC.state.theme);
      history.replaceState(null, "", u.toString());
    } catch (e) {}
  };

  FC.boot = function () {
    const raw = document.getElementById("forecast-data").textContent;
    FC.state.data = JSON.parse(raw);

    document.getElementById("btn-lang").onclick = () => {
      FC.state.lang = FC.state.lang === "de" ? "en" : "de";
      localStorage.setItem("ws_lang", FC.state.lang);
      FC.syncUrl();
      FC.renderApp();
    };
    document.getElementById("btn-theme").onclick = () => {
      FC.state.theme = FC.state.theme === "dark" ? "light" : "dark";
      localStorage.setItem("ws_theme", FC.state.theme);
      FC.syncUrl();
      FC.renderApp();
    };
    document.getElementById("btn-live-refresh").onclick = () => FC.refreshLiveFromAPI();

    window.addEventListener("resize", () => {
      Object.values(FC.state.charts).forEach((c) => { try { c.resize(); } catch (e) {} });
    });

    // Auto-refresh live point series if embedded static snapshot is older than 12 hours
    try {
      const genUtc = FC.state.data.generated_at_utc;
      if (genUtc && (Date.now() - Date.parse(genUtc)) > 12 * 3600 * 1000) {
        FC.refreshLiveFromAPI();
      }
    } catch (e) {}

    FC.renderApp();
  };

  window.addEventListener("DOMContentLoaded", FC.boot);
})();
