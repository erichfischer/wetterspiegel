(function () {
  const I18N = {
    de: {
      title: "Wetter Spiegel bei Bern",
      subtitle: "Station Albitweg (Davis Vantage) · Archiv seit Nov. 2016",
      updated: "Letztes Update",
      backWp: "← Zurück zur Übersicht",
      refresh: "Aktualisieren",
      tabLive: "Live & Aktuell",
      tabExplorer: "Zeitreihen-Explorer",
      tabClimate: "Klimavergleich (2016–2026)",
      tabRecords: "Stationsrekorde",
      tabForecast: "Prognose (ICON-EPS)",
      temp: "Aussentemperatur",
      feelsLike: "Gefühlt",
      dewpoint: "Taupunkt",
      humidity: "Rel. Feuchte",
      pressure: "Luftdruck (QFF)",
      trend3h: "3h-Trend",
      wind: "Wind & Böen",
      gustNow: "Akt. Böe",
      gustToday: "Tagesböe",
      rain: "Niederschlag",
      rainRate: "Intensität",
      rain1h: "Letzte 1h",
      rainMonth: "Monat",
      rainYear: "Jahr",
      indoor: "Innenklima",
      todayMax: "Heute Max",
      todayMin: "Heute Min",
      yesterday: "Gestern",
      rising: "steigend",
      falling: "fallend",
      steady: "stabil",
      live48Title: "Verlauf der letzten 48 Stunden (10-Minuten-Auflösung)",
      live48Sub: "Mausrad oder Slider zum Zoomen · Hover für exakte Messwerte",
      windRose48: "Windrichtungsverteilung (48h)",
      windRosePeriod: "Windrose im gewählten Zeitraum",
      rangeLabel: "Zeitraum:",
      fromLabel: "Von:",
      toLabel: "Bis:",
      resLabel: "Auflösung:",
      applyBtn: "Laden",
      csvBtn: "CSV Export",
      presetSuite: "Ansicht:",
      suiteAll: "Alle Hauptgrössen",
      suiteTemp: "Temperatur, Min/Max & Taupunkt",
      suitePressRain: "Luftdruck & Niederschlag",
      suiteWind: "Wind, Böen & Richtung",
      suiteIndoor: "Aussen vs. Innenklima",
      resAuto: "Automatisch",
      resMin5: "5 Min.",
      resMin10: "10 Min.",
      resHour1: "1 Stunde",
      resDay1: "1 Tag",
      resMonth1: "1 Monat",
      statTempMean: "Ø Temperatur",
      statTempMax: "Maximum",
      statTempMin: "Minimum",
      statRainSum: "Regensumme",
      statGustMax: "Spitzenböe",
      statPressRange: "Luftdruck Min/Max",
      loading: "Lade Stationsdaten …",
      climYoyTitle: "Jahresverlauf im Vergleich (2017–2026)",
      climYoySub: "Vergleiche einzelne Jahre mit dem Stationsmittel (2017–2026) und Spannbreite",
      climMetric: "Messgrösse:",
      mTempSmooth: "Tagesmitteltemperatur (7d geglättet)",
      mRainCum: "Kumulierter Jahresniederschlag (mm)",
      mTempMax: "Tagesmaximum (°C)",
      mTempMin: "Tagesminimum (°C)",
      focusYear: "Vergleichsjahr:",
      heatmapTitle: "Monats-Heatmap & Klimaanomalien (2016–2026)",
      hmTemp: "Monatsmittel (°C)",
      hmAnom: "Temperatur-Anomalie vs. Mittel (Δ°C)",
      hmRain: "Monatsniederschlag (mm)",
      hmTmax: "Monatsmaximum (°C)",
      hmTmin: "Monatsminimum (°C)",
      indTitle: "Klimatologische Kenntage pro Jahr (2017–2026)",
      indSub: "Sommertage (≥25°C), Hitzetage (≥30°C), Frosttage (<0°C), Eistage (Max <0°C) & Regentage (≥1 mm)",
      hotDays: "Hitzetage (≥30°C)",
      summerDays: "Sommertage (≥25°C)",
      frostDays: "Frosttage (Min <0°C)",
      iceDays: "Eistage (Max <0°C)",
      wetDays: "Regentage (≥1 mm)",
      heavyRainDays: "Starkregentage (≥20 mm)",
      recSummaryTitle: "Offizielle Stationsrekorde (Minutenauflösung)",
      colMonth: "Akt. Monat",
      colYear: "Akt. Jahr",
      colAlltime: "Allzeit-Rekord",
      topDaysTitle: "Top-15 Extremtage seit Messbeginn (Klick öffnet Tagesverlauf)",
      rankWarm: "Heisseste Tage (Tmax)",
      rankCold: "Kälteste Nächte (Tmin)",
      rankWet: "Nasseste Tage (Tagessumme)",
      rankWind: "Stürmischste Tage (Böe)",
      recTableTitle: "Durchsuchbare Monats- & Jahresrekordtabelle (2016–2026)",
      recScale: "Aggregation:",
      scaleMonth: "Monate",
      scaleYear: "Jahre",
      filterMonth: "Kalendermonat:",
      allMonths: "Alle Monate",
      inspectDay: "Tag öffnen →",
      monthsShort: ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"]
    },
    en: {
      title: "Wetter Spiegel near Bern",
      subtitle: "Station Albitweg (Davis Vantage) · Archive since Nov 2016",
      updated: "Last update",
      backWp: "← Back to WordPress",
      refresh: "Refresh",
      tabLive: "Live & Today",
      tabExplorer: "Time-Series Explorer",
      tabClimate: "Climate Comparison (2016–2026)",
      tabRecords: "Station Records",
      tabForecast: "Forecast (ICON-EPS)",
      temp: "Outdoor Temperature",
      feelsLike: "Feels like",
      dewpoint: "Dew point",
      humidity: "Rel. Humidity",
      pressure: "Sea-Level Pressure",
      trend3h: "3h Trend",
      wind: "Wind & Gusts",
      gustNow: "Latest gust",
      gustToday: "Today max gust",
      rain: "Precipitation",
      rainRate: "Rain rate",
      rain1h: "Last 1h",
      rainMonth: "Month",
      rainYear: "Year",
      indoor: "Indoor climate",
      todayMax: "Today Max",
      todayMin: "Today Min",
      yesterday: "Yesterday",
      rising: "rising",
      falling: "falling",
      steady: "steady",
      live48Title: "Last 48 Hours Overview (10-minute resolution)",
      live48Sub: "Scroll or drag slider to zoom · Hover for synchronized readings",
      windRose48: "Wind Direction Distribution (48h)",
      windRosePeriod: "Wind Rose (Selected Period)",
      rangeLabel: "Preset:",
      fromLabel: "From:",
      toLabel: "To:",
      resLabel: "Resolution:",
      applyBtn: "Load",
      csvBtn: "Export CSV",
      presetSuite: "View:",
      suiteAll: "All Key Variables",
      suiteTemp: "Temperature, Min/Max & Dew Point",
      suitePressRain: "Pressure & Precipitation",
      suiteWind: "Wind Speed, Gusts & Direction",
      suiteIndoor: "Outdoor vs. Indoor Climate",
      resAuto: "Auto",
      resMin5: "5 min",
      resMin10: "10 min",
      resHour1: "1 hour",
      resDay1: "1 day",
      resMonth1: "1 month",
      statTempMean: "Mean Temp",
      statTempMax: "Max Temp",
      statTempMin: "Min Temp",
      statRainSum: "Total Rain",
      statGustMax: "Peak Gust",
      statPressRange: "Pressure Min/Max",
      loading: "Loading station archive …",
      climYoyTitle: "Year-over-Year Seasonal Comparison (2017–2026)",
      climYoySub: "Overlay individual years against the 2017–2026 station mean & min/max envelope",
      climMetric: "Metric:",
      mTempSmooth: "Daily Mean Temperature (7d rolling)",
      mRainCum: "Cumulative Annual Rainfall (mm)",
      mTempMax: "Daily Max Temperature (°C)",
      mTempMin: "Daily Min Temperature (°C)",
      focusYear: "Compare year:",
      heatmapTitle: "Monthly Heatmap & Climate Anomalies (2016–2026)",
      hmTemp: "Monthly Mean (°C)",
      hmAnom: "Temperature Anomaly vs. Mean (Δ°C)",
      hmRain: "Monthly Precipitation (mm)",
      hmTmax: "Monthly Max (°C)",
      hmTmin: "Monthly Min (°C)",
      indTitle: "Annual Climate Threshold Days (2017–2026)",
      indSub: "Summer days (≥25°C), Hot days (≥30°C), Frost days (<0°C), Ice days (Max <0°C) & Wet days (≥1 mm)",
      hotDays: "Hot days (≥30°C)",
      summerDays: "Summer days (≥25°C)",
      frostDays: "Frost days (Min <0°C)",
      iceDays: "Ice days (Max <0°C)",
      wetDays: "Wet days (≥1 mm)",
      heavyRainDays: "Heavy rain (≥20 mm)",
      recSummaryTitle: "Official Station Extremes (Minute Precision)",
      colMonth: "Current Month",
      colYear: "Current Year",
      colAlltime: "All-Time Record",
      topDaysTitle: "Top-15 All-Time Extreme Days (Click any date to inspect hourly profile)",
      rankWarm: "Warmest Days (Tmax)",
      rankCold: "Coldest Nights (Tmin)",
      rankWet: "Wettest Days (Daily Rain)",
      rankWind: "Windiest Days (Peak Gust)",
      recTableTitle: "Sortable Monthly & Annual Extremes Archive (2016–2026)",
      recScale: "Scale:",
      scaleMonth: "Monthly",
      scaleYear: "Annual",
      filterMonth: "Calendar month:",
      allMonths: "All months",
      inspectDay: "Open day →",
      monthsShort: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
    }
  };

  const params = new URLSearchParams(window.location.search);
  const WS = (window.WS = window.WS || {});
  WS.I18N = I18N;
  WS.state = {
    lang: params.get("lang") || localStorage.getItem("ws_lang") || "de",
    theme: params.get("theme") || localStorage.getItem("ws_theme") || "dark",
    tab: params.get("tab") || "live",
    live: window.__WS_BOOT__ || null,
    seriesCache: {},
    daily10Y: null,
    recordsCache: {},
    charts: {},
    exp: {
      preset: "7D",
      from: "",
      to: "",
      res: "auto",
      suite: "all",
      lastRows: []
    },
    clim: {
      metric: "tempSmooth",
      compareYear: "2022",
      hmMode: "anom"
    },
    rec: {
      rankCat: "warm",
      scale: "month1",
      monthFilter: "all",
      sortCol: 0,
      sortAsc: false
    }
  };

  WS.t = function (k) {
    return (I18N[WS.state.lang] && I18N[WS.state.lang][k]) || I18N.de[k] || k;
  };
  WS.num = function (v) {
    if (v === null || v === undefined || v === "" || v === "--" || v === "NaN") return null;
    const n = parseFloat(v);
    return Number.isFinite(n) ? n : null;
  };
  WS.fmt = function (v, dec, unit) {
    const n = WS.num(v);
    if (n === null) return "–";
    return n.toFixed(dec !== undefined ? dec : 1) + (unit ? " " + unit : "");
  };

  WS.chartTheme = function () {
    const dark = WS.state.theme === "dark";
    return {
      text: dark ? "#e2e8f0" : "#0f172a",
      muted: dark ? "#94a3b8" : "#64748b",
      grid: dark ? "rgba(148,163,184,0.14)" : "rgba(15,23,42,0.09)",
      tooltipBg: dark ? "rgba(15,23,42,0.95)" : "rgba(255,255,255,0.96)",
      border: dark ? "#334155" : "#cbd5e1"
    };
  };

  WS.getChart = function (domId) {
    const el = document.getElementById(domId);
    if (!el || !window.echarts) return null;
    let inst = echarts.getInstanceByDom(el);
    if (!inst) inst = echarts.init(el);
    WS.state.charts[domId] = inst;
    return inst;
  };

  WS.parseSeriesCSV = function (txt) {
    const rows = [];
    const lines = txt.trim().split(/\r?\n/);
    for (let i = 0; i < lines.length; i++) {
      const ln = lines[i].trim();
      if (!ln || ln.startsWith("<")) continue;
      const p = ln.split(",");
      if (p.length < 13) continue;
      rows.push({
        ts: p[0],
        temp: WS.num(p[1]),
        tmin: WS.num(p[2]),
        tmax: WS.num(p[3]),
        hum: WS.num(p[4]),
        dew: WS.num(p[5]),
        chill: WS.num(p[6]),
        heat: WS.num(p[7]),
        press: WS.num(p[8]),
        rain: WS.num(p[9]),
        rrate: WS.num(p[10]),
        wind: WS.num(p[11]),
        gust: WS.num(p[12]),
        wdir: WS.num(p[13]),
        inTemp: WS.num(p[14]),
        inHum: WS.num(p[15])
      });
    }
    return rows;
  };


  // Cross-origin Meteoplug postMessage client (for GitHub Pages -> meteoplug.com)
  WS._reqSeq = 1;
  WS._pending = {};
  WS._bridgeReady = new Promise((resolve) => { WS._resolveBridge = resolve; });

  window.addEventListener("message", function (ev) {
    if (ev.origin !== "https://www.meteoplug.com") return;
    const msg = ev.data;
    if (!msg) return;
    if (msg.type === "ws_ready") {
      WS._resolveBridge();
    } else if (msg.type === "ws_res" && msg.id && WS._pending[msg.id]) {
      const p = WS._pending[msg.id];
      delete WS._pending[msg.id];
      if (msg.ok) p.resolve(msg.body);
      else p.reject(new Error(msg.error || "Meteoplug bridge error"));
    }
  });

  WS.mpFetchText = async function (path) {
    await WS._bridgeReady;
    const frame = document.getElementById("mp-bridge");
    if (!frame || !frame.contentWindow) throw new Error("Meteoplug data bridge unavailable");
    const id = "r" + (WS._reqSeq++);
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        delete WS._pending[id];
        reject(new Error("Timeout fetching station data"));
      }, 25000);
      WS._pending[id] = {
        resolve: (body) => { clearTimeout(timer); resolve(body); },
        reject: (err) => { clearTimeout(timer); reject(err); }
      };
      frame.contentWindow.postMessage({ type: "ws_req", id: id, path: path }, "https://www.meteoplug.com");
    });
  };

  WS.fetchSeries = async function (timeframe, resolution, fresh) {
    const key = timeframe + "|" + resolution;
    if (!fresh && WS.state.seriesCache[key]) return WS.state.seriesCache[key];
    const path = window.__WS_CFG__.seriesUrl + "&timeframe=" + encodeURIComponent(timeframe) + "&resolution=" + encodeURIComponent(resolution) + (fresh ? "&fresh=1" : "");
    const txt = await WS.mpFetchText(path);
    const parsed = WS.parseSeriesCSV(txt);
    WS.state.seriesCache[key] = parsed;
    return parsed;
  };

  WS.ensureDaily10Y = async function () {
    if (WS.state.daily10Y) return WS.state.daily10Y;
    const nowY = new Date().getFullYear();
    const tf = "20161101000000-" + nowY + "1231235959";
    WS.state.daily10Y = await WS.fetchSeries(tf, "day1", false);
    return WS.state.daily10Y;
  };

})();

(function () {
  const WS = window.WS;
  WS.renderWindRose = function (domId, rows) {
    const chart = WS.getChart(domId);
    if (!chart) return;
    const ct = WS.chartTheme();
    const dirs = ["N", "NNE", "NE", "ENE", "E", "ESE", "SE", "SSE", "S", "SSW", "SW", "WSW", "W", "WNW", "NW", "NNW"];
    const bCalm = new Array(16).fill(0);
    const bMod = new Array(16).fill(0);
    const bStrong = new Array(16).fill(0);
    let total = 0;
    rows.forEach((r) => {
      if (r.wdir === null || r.wind === null || r.wind <= 0.2) return;
      const idx = Math.round(r.wdir / 22.5) % 16;
      total++;
      if (r.wind < 5) bCalm[idx]++;
      else if (r.wind < 15) bMod[idx]++;
      else bStrong[idx]++;
    });
    const pct = (arr) => arr.map((c) => (total ? +((c / total) * 100).toFixed(1) : 0));
    chart.setOption({
      backgroundColor: "transparent",
      tooltip: { trigger: "item", backgroundColor: ct.tooltipBg, borderColor: ct.border, textStyle: { color: ct.text } },
      legend: { bottom: 0, textStyle: { color: ct.muted, fontSize: 11 }, data: ["< 5 km/h", "5–15 km/h", "≥ 15 km/h"] },
      polar: { center: ["50%", "46%"], radius: "68%" },
      angleAxis: { type: "category", data: dirs, startAngle: 101.25, axisLabel: { color: ct.muted, fontSize: 10 }, splitLine: { show: true, lineStyle: { color: ct.grid } } },
      radiusAxis: { axisLabel: { color: ct.muted, fontSize: 9, formatter: "{value}%" }, splitLine: { lineStyle: { color: ct.grid } } },
      series: [
        { type: "bar", coordinateSystem: "polar", stack: "w", name: "< 5 km/h", data: pct(bCalm), itemStyle: { color: "#38bdf8" } },
        { type: "bar", coordinateSystem: "polar", stack: "w", name: "5–15 km/h", data: pct(bMod), itemStyle: { color: "#34d399" } },
        { type: "bar", coordinateSystem: "polar", stack: "w", name: "≥ 15 km/h", data: pct(bStrong), itemStyle: { color: "#fbbf24" } }
      ]
    }, true);
  };

  WS.renderLiveTab = async function () {
    const box = document.getElementById("view-container");
    const d = WS.state.live || { cur: {}, today: {}, yesterday: {} };
    const c = d.cur || {};
    const td = d.today || {};
    const yd = d.yesterday || {};

    const tNow = WS.num(c.temp);
    const chill = WS.num(c.chill);
    const heat = WS.num(c.heat);
    let feels = tNow;
    if (tNow !== null) {
      if (tNow <= 10 && chill !== null) feels = chill;
      else if (tNow >= 25 && heat !== null) feels = heat;
    }
    const pNow = WS.num(c.press);
    const p3h = WS.num(c.press_3h);
    const dp = pNow !== null && p3h !== null ? pNow - p3h : null;
    let pBadge = `<span class="badge badge-flat">→ ${WS.t("steady")}</span>`;
    if (dp !== null) {
      const sign = dp >= 0 ? "+" : "";
      if (dp >= 0.7) pBadge = `<span class="badge badge-up">↗ ${sign}${dp.toFixed(1)} hPa (${WS.t("rising")})</span>`;
      else if (dp <= -0.7) pBadge = `<span class="badge badge-down">↘ ${sign}${dp.toFixed(1)} hPa (${WS.t("falling")})</span>`;
      else pBadge = `<span class="badge badge-flat">→ ${sign}${dp.toFixed(1)} hPa (${WS.t("steady")})</span>`;
    }
    const wdeg = WS.num(c.dir_deg) || 0;

    box.innerHTML = `
      <div class="grid-hero">
        <div class="kpi-card">
          <div class="kpi-bar" style="background:linear-gradient(90deg,#38bdf8,#818cf8)"></div>
          <div>
            <div class="kpi-head"><span class="kpi-label">${WS.t("temp")}</span><span class="badge badge-flat">${WS.t("feelsLike")}: ${WS.fmt(feels, 1, "°C")}</span></div>
            <div class="kpi-main"><span class="kpi-val">${WS.fmt(c.temp, 1)}</span><span class="kpi-unit">°C</span></div>
          </div>
          <div class="kpi-meta">
            <div>${WS.t("todayMax")}: <strong style="color:var(--red)">${WS.fmt(td.tmax, 1, "°C")}</strong> <small>(${td.tmax_t || ""})</small></div>
            <div>${WS.t("todayMin")}: <strong style="color:var(--blue)">${WS.fmt(td.tmin, 1, "°C")}</strong> <small>(${td.tmin_t || ""})</small></div>
            <div>${WS.t("dewpoint")}: <strong>${WS.fmt(c.dew, 1, "°C")}</strong></div>
            <div>${WS.t("yesterday")}: <strong>${WS.fmt(yd.tmin, 1)} .. ${WS.fmt(yd.tmax, 1)} °C</strong></div>
          </div>
        </div>

        <div class="kpi-card">
          <div class="kpi-bar" style="background:linear-gradient(90deg,#34d399,#fbbf24)"></div>
          <div>
            <div class="kpi-head"><span class="kpi-label">${WS.t("wind")}</span><span class="badge badge-flat">${c.dir_txt || "–"} (${WS.fmt(wdeg, 0)}°)</span></div>
            <div class="compass-row">
              <svg class="compass-svg" viewBox="0 0 80 80">
                <circle cx="40" cy="40" r="34" fill="none" stroke="var(--border)" stroke-width="2"/>
                <text x="40" y="14" text-anchor="middle" font-size="8" fill="var(--text-muted)" font-weight="700">N</text>
                <text x="69" y="43" text-anchor="middle" font-size="8" fill="var(--text-muted)">E</text>
                <text x="40" y="72" text-anchor="middle" font-size="8" fill="var(--text-muted)">S</text>
                <text x="11" y="43" text-anchor="middle" font-size="8" fill="var(--text-muted)">W</text>
                <g transform="rotate(${wdeg}, 40, 40)">
                  <polygon points="40,15 35,44 40,39 45,44" fill="#34d399"/>
                  <circle cx="40" cy="40" r="3.5" fill="var(--text)"/>
                </g>
              </svg>
              <div>
                <div class="kpi-main" style="margin:0"><span class="kpi-val">${WS.fmt(c.wind, 1)}</span><span class="kpi-unit">km/h</span></div>
                <div style="font-size:0.8rem;color:var(--amber);font-weight:600">${WS.t("gustNow")}: ${WS.fmt(c.gust, 1, "km/h")}</div>
              </div>
            </div>
          </div>
          <div class="kpi-meta">
            <div>${WS.t("gustToday")}: <strong>${WS.fmt(td.gust, 1, "km/h")}</strong> <small>(${td.gust_t || ""})</small></div>
            <div>${WS.t("yesterday")}: <strong>${WS.fmt(yd.gust, 1, "km/h")}</strong></div>
          </div>
        </div>

        <div class="kpi-card">
          <div class="kpi-bar" style="background:linear-gradient(90deg,#c084fc,#6366f1)"></div>
          <div>
            <div class="kpi-head"><span class="kpi-label">${WS.t("pressure")}</span>${pBadge}</div>
            <div class="kpi-main"><span class="kpi-val">${WS.fmt(c.press, 1)}</span><span class="kpi-unit">hPa</span></div>
          </div>
          <div class="kpi-meta">
            <div>${WS.t("humidity")}: <strong>${WS.fmt(c.hum, 0, "%")}</strong></div>
            <div>${WS.t("indoor")}: <strong>${WS.fmt(c.in_temp, 1, "°C")} / ${WS.fmt(c.in_hum, 0, "%")}</strong></div>
            <div>Max: <strong>${WS.fmt(td.pmax, 1, "hPa")}</strong></div>
            <div>Min: <strong>${WS.fmt(td.pmin, 1, "hPa")}</strong></div>
          </div>
        </div>

        <div class="kpi-card">
          <div class="kpi-bar" style="background:linear-gradient(90deg,#3b82f6,#06b6d4)"></div>
          <div>
            <div class="kpi-head"><span class="kpi-label">${WS.t("rain")}</span><span class="badge badge-flat">${WS.t("rainRate")}: ${WS.fmt(c.rain_rate, 1, "mm/h")}</span></div>
            <div class="kpi-main"><span class="kpi-val">${WS.fmt(c.rain_today, 1)}</span><span class="kpi-unit">mm</span></div>
          </div>
          <div class="kpi-meta">
            <div>${WS.t("rain1h")}: <strong>${WS.fmt(c.rain_1h, 1, "mm")}</strong></div>
            <div>${WS.t("yesterday")}: <strong>${WS.fmt(c.rain_yest, 1, "mm")}</strong></div>
            <div>${WS.t("rainMonth")}: <strong>${WS.fmt(c.rain_month, 1, "mm")}</strong></div>
            <div>${WS.t("rainYear")}: <strong>${WS.fmt(c.rain_year, 1, "mm")}</strong></div>
          </div>
        </div>
      </div>

      <div class="grid-2">
        <div class="panel">
          <div class="panel-head">
            <div><div class="panel-title">${WS.t("live48Title")}</div><div class="panel-sub">${WS.t("live48Sub")}</div></div>
            <button class="pill-btn" id="btn-open-exp">${WS.t("tabExplorer")} →</button>
          </div>
          <div id="chart-live-48h" class="chart-box"></div>
        </div>
        <div class="panel">
          <div class="panel-head"><div><div class="panel-title">${WS.t("windRose48")}</div><div class="panel-sub">Albitweg · 16 Sektoren</div></div></div>
          <div id="chart-rose-48h" class="chart-box"></div>
        </div>
      </div>
    `;

    document.getElementById("btn-open-exp").onclick = () => WS.switchTab("explorer");

    const rows = await WS.fetchSeries("2D", "min10", false);
    WS.renderMultiSeriesChart("chart-live-48h", rows, "all");
    WS.renderWindRose("chart-rose-48h", rows);
  };

  WS.renderMultiSeriesChart = function (domId, rows, suite) {
    const chart = WS.getChart(domId);
    if (!chart) return;
    const ct = WS.chartTheme();
    const x = rows.map((r) => r.ts.replace("T", " "));
    let yAxes = [];
    let series = [];

    if (suite === "temp") {
      yAxes = [{ type: "value", name: "°C", axisLabel: { color: ct.muted }, splitLine: { lineStyle: { color: ct.grid } } }];
      series = [
        { name: "Temp Max", type: "line", data: rows.map((r) => r.tmax), showSymbol: false, lineStyle: { width: 1, type: "dashed", color: "#f87171" }, itemStyle: { color: "#f87171" } },
        { name: "Temp Ø", type: "line", data: rows.map((r) => r.temp), showSymbol: false, lineStyle: { width: 2.5, color: "#38bdf8" }, itemStyle: { color: "#38bdf8" } },
        { name: "Temp Min", type: "line", data: rows.map((r) => r.tmin), showSymbol: false, lineStyle: { width: 1, type: "dashed", color: "#60a5fa" }, itemStyle: { color: "#60a5fa" } },
        { name: WS.t("dewpoint"), type: "line", data: rows.map((r) => r.dew), showSymbol: false, lineStyle: { width: 1.5, color: "#a78bfa" }, itemStyle: { color: "#a78bfa" } },
        { name: "Windchill", type: "line", data: rows.map((r) => r.chill), showSymbol: false, lineStyle: { width: 1.2, color: "#2dd4bf" }, itemStyle: { color: "#2dd4bf" } }
      ];
    } else if (suite === "pressRain") {
      yAxes = [
        { type: "value", name: "hPa", scale: true, axisLabel: { color: ct.muted }, splitLine: { lineStyle: { color: ct.grid } } },
        { type: "value", name: "mm", min: 0, axisLabel: { color: ct.muted }, splitLine: { show: false } }
      ];
      series = [
        { name: WS.t("rain"), type: "bar", yAxisIndex: 1, data: rows.map((r) => r.rain), itemStyle: { color: "#3b82f6", borderRadius: [2, 2, 0, 0] } },
        { name: WS.t("pressure"), type: "line", yAxisIndex: 0, data: rows.map((r) => r.press), showSymbol: false, lineStyle: { width: 2.5, color: "#c084fc" }, itemStyle: { color: "#c084fc" } }
      ];
    } else if (suite === "wind") {
      yAxes = [
        { type: "value", name: "km/h", min: 0, axisLabel: { color: ct.muted }, splitLine: { lineStyle: { color: ct.grid } } },
        { type: "value", name: "°", min: 0, max: 360, interval: 90, axisLabel: { color: ct.muted, formatter: (v) => ({ 0: "N", 90: "E", 180: "S", 270: "W", 360: "N" }[v] || v) }, splitLine: { show: false } }
      ];
      series = [
        { name: "Wind Ø", type: "line", data: rows.map((r) => r.wind), showSymbol: false, areaStyle: { opacity: 0.16, color: "#34d399" }, lineStyle: { width: 2, color: "#34d399" }, itemStyle: { color: "#34d399" } },
        { name: "Gust Max", type: "line", data: rows.map((r) => r.gust), showSymbol: false, lineStyle: { width: 1.8, color: "#fbbf24" }, itemStyle: { color: "#fbbf24" } },
        { name: "Dir (°)", type: "scatter", yAxisIndex: 1, symbolSize: 4, data: rows.map((r) => r.wdir), itemStyle: { color: "#94a3b8" } }
      ];
    } else if (suite === "indoor") {
      yAxes = [
        { type: "value", name: "°C", axisLabel: { color: ct.muted }, splitLine: { lineStyle: { color: ct.grid } } },
        { type: "value", name: "%", min: 0, max: 100, axisLabel: { color: ct.muted }, splitLine: { show: false } }
      ];
      series = [
        { name: "Outdoor °C", type: "line", data: rows.map((r) => r.temp), showSymbol: false, lineStyle: { width: 2.2, color: "#38bdf8" }, itemStyle: { color: "#38bdf8" } },
        { name: "Indoor °C", type: "line", data: rows.map((r) => r.inTemp), showSymbol: false, lineStyle: { width: 2.2, color: "#fb923c" }, itemStyle: { color: "#fb923c" } },
        { name: "Outdoor %", type: "line", yAxisIndex: 1, data: rows.map((r) => r.hum), showSymbol: false, lineStyle: { width: 1.4, type: "dashed", color: "#60a5fa" }, itemStyle: { color: "#60a5fa" } },
        { name: "Indoor %", type: "line", yAxisIndex: 1, data: rows.map((r) => r.inHum), showSymbol: false, lineStyle: { width: 1.4, type: "dashed", color: "#facc15" }, itemStyle: { color: "#facc15" } }
      ];
    } else {
      yAxes = [
        { type: "value", name: "°C / km/h", axisLabel: { color: ct.muted }, splitLine: { lineStyle: { color: ct.grid } } },
        { type: "value", name: "hPa", scale: true, axisLabel: { color: ct.muted }, splitLine: { show: false } },
        { type: "value", name: "mm", min: 0, show: false }
      ];
      series = [
        { name: WS.t("rain") + " (mm)", type: "bar", yAxisIndex: 2, data: rows.map((r) => r.rain), itemStyle: { color: "rgba(59,130,246,0.65)" } },
        { name: "Temp (°C)", type: "line", yAxisIndex: 0, data: rows.map((r) => r.temp), showSymbol: false, lineStyle: { width: 2.5, color: "#38bdf8" }, itemStyle: { color: "#38bdf8" } },
        { name: WS.t("dewpoint") + " (°C)", type: "line", yAxisIndex: 0, data: rows.map((r) => r.dew), showSymbol: false, lineStyle: { width: 1.4, color: "#a78bfa" }, itemStyle: { color: "#a78bfa" } },
        { name: "Gust (km/h)", type: "line", yAxisIndex: 0, data: rows.map((r) => r.gust), showSymbol: false, lineStyle: { width: 1.3, color: "#fbbf24" }, itemStyle: { color: "#fbbf24" } },
        { name: "QFF (hPa)", type: "line", yAxisIndex: 1, data: rows.map((r) => r.press), showSymbol: false, lineStyle: { width: 1.8, color: "#34d399" }, itemStyle: { color: "#34d399" } }
      ];
    }

    chart.setOption({
      backgroundColor: "transparent",
      tooltip: { trigger: "axis", backgroundColor: ct.tooltipBg, borderColor: ct.border, textStyle: { color: ct.text, fontSize: 12 } },
      legend: { top: 0, textStyle: { color: ct.text, fontSize: 11 } },
      grid: { left: 52, right: 56, top: 38, bottom: 58 },
      xAxis: { type: "category", data: x, axisLabel: { color: ct.muted, fontSize: 10 }, axisLine: { lineStyle: { color: ct.border } } },
      yAxis: yAxes,
      dataZoom: [
        { type: "inside", start: 0, end: 100 },
        { type: "slider", height: 22, bottom: 10, borderColor: ct.border, textStyle: { color: ct.muted } }
      ],
      series: series
    }, true);
  };

  WS.renderExplorerTab = async function () {
    const box = document.getElementById("view-container");
    const ex = WS.state.exp;
    const presets = ["24H", "3D", "7D", "30D", "90D", "1Y", "ALL"];

    box.innerHTML = `
      <div class="toolbar">
        <div class="toolbar-group">
          <label>${WS.t("rangeLabel")}</label>
          ${presets.map((p) => `<button class="pill-btn ${ex.preset === p ? "active" : ""}" data-preset="${p}">${p}</button>`).join("")}
        </div>
        <div class="toolbar-group">
          <label>${WS.t("fromLabel")}</label>
          <input type="date" id="exp-from" class="inp" value="${ex.from}" min="2016-11-01">
          <label>${WS.t("toLabel")}</label>
          <input type="date" id="exp-to" class="inp" value="${ex.to}" min="2016-11-01">
        </div>
        <div class="toolbar-group">
          <label>${WS.t("resLabel")}</label>
          <select id="exp-res" class="inp">
            <option value="auto" ${ex.res === "auto" ? "selected" : ""}>${WS.t("resAuto")}</option>
            <option value="min5" ${ex.res === "min5" ? "selected" : ""}>${WS.t("resMin5")}</option>
            <option value="min10" ${ex.res === "min10" ? "selected" : ""}>${WS.t("resMin10")}</option>
            <option value="hour1" ${ex.res === "hour1" ? "selected" : ""}>${WS.t("resHour1")}</option>
            <option value="day1" ${ex.res === "day1" ? "selected" : ""}>${WS.t("resDay1")}</option>
            <option value="month1" ${ex.res === "month1" ? "selected" : ""}>${WS.t("resMonth1")}</option>
          </select>
          <button class="pill-btn active" id="exp-apply">${WS.t("applyBtn")}</button>
        </div>
        <div class="toolbar-group" style="margin-left:auto">
          <label>${WS.t("presetSuite")}</label>
          <select id="exp-suite" class="inp">
            <option value="all" ${ex.suite === "all" ? "selected" : ""}>${WS.t("suiteAll")}</option>
            <option value="temp" ${ex.suite === "temp" ? "selected" : ""}>${WS.t("suiteTemp")}</option>
            <option value="pressRain" ${ex.suite === "pressRain" ? "selected" : ""}>${WS.t("suitePressRain")}</option>
            <option value="wind" ${ex.suite === "wind" ? "selected" : ""}>${WS.t("suiteWind")}</option>
            <option value="indoor" ${ex.suite === "indoor" ? "selected" : ""}>${WS.t("suiteIndoor")}</option>
          </select>
          <button class="pill-btn" id="exp-csv">⬇ ${WS.t("csvBtn")}</button>
        </div>
      </div>

      <div id="exp-stats" class="stats-strip"></div>

      <div class="grid-2">
        <div class="panel">
          <div class="panel-head">
            <div><div class="panel-title" id="exp-chart-title">${WS.t("tabExplorer")}</div><div class="panel-sub">${WS.t("live48Sub")}</div></div>
            <span id="exp-status" class="loading-note"></span>
          </div>
          <div id="chart-explorer-main" class="chart-box-tall"></div>
        </div>
        <div class="panel">
          <div class="panel-head"><div><div class="panel-title">${WS.t("windRosePeriod")}</div><div class="panel-sub" id="exp-rose-sub"></div></div></div>
          <div id="chart-explorer-rose" class="chart-box-tall"></div>
        </div>
      </div>
    `;

    box.querySelectorAll("[data-preset]").forEach((btn) => {
      btn.onclick = () => {
        ex.preset = btn.getAttribute("data-preset");
        ex.from = "";
        ex.to = "";
        WS.renderExplorerTab();
      };
    });
    document.getElementById("exp-apply").onclick = () => {
      ex.from = document.getElementById("exp-from").value;
      ex.to = document.getElementById("exp-to").value;
      if (ex.from && ex.to) ex.preset = "CUSTOM";
      ex.res = document.getElementById("exp-res").value;
      WS.loadExplorerData();
    };
    document.getElementById("exp-res").onchange = (e) => {
      ex.res = e.target.value;
      WS.loadExplorerData();
    };
    document.getElementById("exp-suite").onchange = (e) => {
      ex.suite = e.target.value;
      if (ex.lastRows.length) WS.renderMultiSeriesChart("chart-explorer-main", ex.lastRows, ex.suite);
    };
    document.getElementById("exp-csv").onclick = () => WS.downloadExplorerCSV();

    await WS.loadExplorerData();
  };

  WS.loadExplorerData = async function () {
    const ex = WS.state.exp;
    const stEl = document.getElementById("exp-status");
    if (stEl) stEl.textContent = WS.t("loading");

    let tf = ex.preset;
    let autoRes = "hour1";
    if (ex.preset === "CUSTOM" && ex.from && ex.to) {
      const f = ex.from.replace(/-/g, "") + "000000";
      const t = ex.to.replace(/-/g, "") + "235959";
      tf = f + "-" + t;
      const days = Math.max(1, (new Date(ex.to) - new Date(ex.from)) / 86400000 + 1);
      autoRes = days <= 2 ? "min5" : days <= 7 ? "min10" : days <= 60 ? "hour1" : days <= 1500 ? "day1" : "month1";
    } else if (ex.preset === "24H") {
      autoRes = "min5";
    } else if (ex.preset === "3D") {
      autoRes = "min10";
    } else if (ex.preset === "7D" || ex.preset === "30D") {
      autoRes = "hour1";
    } else if (ex.preset === "90D" || ex.preset === "1Y") {
      autoRes = "day1";
    } else if (ex.preset === "ALL") {
      const nowY = new Date().getFullYear();
      tf = "20161101000000-" + nowY + "1231235959";
      autoRes = "day1";
    }
    const res = ex.res === "auto" ? autoRes : ex.res;
    const rows = tf.startsWith("20161101") && res === "day1" ? await WS.ensureDaily10Y() : await WS.fetchSeries(tf, res, false);
    ex.lastRows = rows;
    if (stEl) stEl.textContent = rows.length + " pts (" + res + ")";
    const rSub = document.getElementById("exp-rose-sub");
    if (rSub && rows.length) rSub.textContent = rows[0].ts.slice(0, 10) + " → " + rows[rows.length - 1].ts.slice(0, 10);

    WS.updateExplorerStats(rows);
    WS.renderMultiSeriesChart("chart-explorer-main", rows, ex.suite);
    WS.renderWindRose("chart-explorer-rose", rows);
  };

  WS.updateExplorerStats = function (rows) {
    const el = document.getElementById("exp-stats");
    if (!el || !rows.length) return;
    let tSum = 0, tCnt = 0, tMax = -999, tMaxTs = "", tMin = 999, tMinTs = "", rSum = 0, gMax = 0, gMaxTs = "", pMin = 9999, pMax = 0;
    rows.forEach((r) => {
      if (r.temp !== null) { tSum += r.temp; tCnt++; }
      const hi = r.tmax !== null ? r.tmax : r.temp;
      const lo = r.tmin !== null ? r.tmin : r.temp;
      if (hi !== null && hi > tMax) { tMax = hi; tMaxTs = r.ts; }
      if (lo !== null && lo < tMin) { tMin = lo; tMinTs = r.ts; }
      if (r.rain !== null) rSum += r.rain;
      if (r.gust !== null && r.gust > gMax) { gMax = r.gust; gMaxTs = r.ts; }
      if (r.press !== null) {
        if (r.press < pMin) pMin = r.press;
        if (r.press > pMax) pMax = r.press;
      }
    });
    el.innerHTML = `
      <div class="stat-mini"><div class="lbl">${WS.t("statTempMean")}</div><div class="val">${tCnt ? (tSum / tCnt).toFixed(1) + " °C" : "–"}</div><div class="sub">${rows.length} Messintervalle</div></div>
      <div class="stat-mini"><div class="lbl">${WS.t("statTempMax")}</div><div class="val" style="color:var(--red)">${tMax > -900 ? tMax.toFixed(1) + " °C" : "–"}</div><div class="sub">${tMaxTs.replace("T", " ")}</div></div>
      <div class="stat-mini"><div class="lbl">${WS.t("statTempMin")}</div><div class="val" style="color:var(--blue)">${tMin < 900 ? tMin.toFixed(1) + " °C" : "–"}</div><div class="sub">${tMinTs.replace("T", " ")}</div></div>
      <div class="stat-mini"><div class="lbl">${WS.t("statRainSum")}</div><div class="val" style="color:#38bdf8">${rSum.toFixed(1)} mm</div><div class="sub">${WS.t("rain")}</div></div>
      <div class="stat-mini"><div class="lbl">${WS.t("statGustMax")}</div><div class="val" style="color:var(--amber)">${gMax.toFixed(1)} km/h</div><div class="sub">${gMaxTs.replace("T", " ")}</div></div>
      <div class="stat-mini"><div class="lbl">${WS.t("statPressRange")}</div><div class="val">${pMin < 9000 ? pMin.toFixed(0) + "–" + pMax.toFixed(0) : "–"}</div><div class="sub">hPa (QFF)</div></div>
    `;
  };

  WS.downloadExplorerCSV = function () {
    const rows = WS.state.exp.lastRows || [];
    if (!rows.length) return;
    const hdr = "timestamp,temp_c,tmin_c,tmax_c,hum_pct,dew_c,chill_c,heat_c,seapress_hpa,rain_mm,rainrate_mmh,wind_kmh,gust_kmh,winddir_deg,indoor_temp_c,indoor_hum_pct\n";
    const body = rows.map((r) => [r.ts, r.temp, r.tmin, r.tmax, r.hum, r.dew, r.chill, r.heat, r.press, r.rain, r.rrate, r.wind, r.gust, r.wdir, r.inTemp, r.inHum].join(",")).join("\n");
    const blob = new Blob([hdr + body], { type: "text/csv;charset=utf-8;" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "wetterspiegel_" + WS.state.exp.preset + ".csv";
    a.click();
  };

  WS.inspectSpecificDay = function (dateStr) {
    if (!dateStr || dateStr.length < 10) return;
    const d = dateStr.slice(0, 10);
    WS.state.exp.preset = "CUSTOM";
    WS.state.exp.from = d;
    WS.state.exp.to = d;
    WS.state.exp.res = "min10";
    WS.state.exp.suite = "all";
    WS.switchTab("explorer");
  };
})();

(function () {
  const WS = window.WS;

  WS.fetchRecordsTable = async function (scale) {
    if (WS.state.recordsCache[scale]) return WS.state.recordsCache[scale];
    const path = window.__WS_CFG__.recordsUrl + "&timeframe=15Y&resolution=" + encodeURIComponent(scale);
    const html = await WS.mpFetchText(path);
    const doc = new DOMParser().parseFromString(html, "text/html");
    const trs = Array.from(doc.querySelectorAll("tr"));
    const out = [];
    for (let i = 1; i < trs.length; i++) {
      const tds = Array.from(trs[i].querySelectorAll("td")).map((td) => td.textContent.trim());
      if (tds.length < 18) continue;
      out.push({
        period: scale === "year1" ? tds[0].slice(0, 4) : tds[0],
        tmean: WS.num(tds[1]),
        tmax: WS.num(tds[2]), tmax_t: tds[3],
        tmin: WS.num(tds[4]), tmin_t: tds[5],
        heatmax: WS.num(tds[6]),
        chillmin: WS.num(tds[7]), chillmin_t: tds[8],
        gustmax: WS.num(tds[9]), gustmax_t: tds[10],
        rain: WS.num(tds[11]),
        raindays: WS.num(tds[12]),
        ratemax: WS.num(tds[13]), ratemax_t: tds[14],
        pmax: WS.num(tds[15]), pmax_t: tds[16],
        pmin: WS.num(tds[17]), pmin_t: tds[18]
      });
    }
    WS.state.recordsCache[scale] = out;
    return out;
  };

  WS.renderClimateTab = async function () {
    const box = document.getElementById("view-container");
    const cl = WS.state.clim;
    box.innerHTML = `<div class="panel"><span class="loading-note">${WS.t("loading")}</span></div>`;

    const daily = await WS.ensureDaily10Y();
    const nowY = String(new Date().getFullYear());
    const yearsSet = new Set();
    daily.forEach((r) => {
      const y = r.ts.slice(0, 4);
      if (+y >= 2017) yearsSet.add(y);
    });
    const years = Array.from(yearsSet).sort();
    if (!years.includes(cl.compareYear)) cl.compareYear = years[years.length - 2] || "2025";

    box.innerHTML = `
      <div class="panel">
        <div class="panel-head">
          <div><div class="panel-title">${WS.t("climYoyTitle")}</div><div class="panel-sub">${WS.t("climYoySub")}</div></div>
          <div class="toolbar-group">
            <label>${WS.t("climMetric")}</label>
            <select id="clim-metric" class="inp">
              <option value="tempSmooth" ${cl.metric === "tempSmooth" ? "selected" : ""}>${WS.t("mTempSmooth")}</option>
              <option value="rainCum" ${cl.metric === "rainCum" ? "selected" : ""}>${WS.t("mRainCum")}</option>
              <option value="tmax" ${cl.metric === "tmax" ? "selected" : ""}>${WS.t("mTempMax")}</option>
              <option value="tmin" ${cl.metric === "tmin" ? "selected" : ""}>${WS.t("mTempMin")}</option>
            </select>
            <label>${WS.t("focusYear")}</label>
            <select id="clim-year" class="inp">
              ${years.filter((y) => y !== nowY).map((y) => `<option value="${y}" ${cl.compareYear === y ? "selected" : ""}>${y}</option>`).join("")}
            </select>
          </div>
        </div>
        <div id="chart-clim-yoy" class="chart-box-tall"></div>
      </div>

      <div class="panel">
        <div class="panel-head">
          <div><div class="panel-title">${WS.t("heatmapTitle")}</div></div>
          <div class="toolbar-group">
            <select id="clim-hm" class="inp">
              <option value="anom" ${cl.hmMode === "anom" ? "selected" : ""}>${WS.t("hmAnom")}</option>
              <option value="temp" ${cl.hmMode === "temp" ? "selected" : ""}>${WS.t("hmTemp")}</option>
              <option value="rain" ${cl.hmMode === "rain" ? "selected" : ""}>${WS.t("hmRain")}</option>
              <option value="tmax" ${cl.hmMode === "tmax" ? "selected" : ""}>${WS.t("hmTmax")}</option>
              <option value="tmin" ${cl.hmMode === "tmin" ? "selected" : ""}>${WS.t("hmTmin")}</option>
            </select>
          </div>
        </div>
        <div id="chart-clim-heatmap" class="chart-box"></div>
      </div>

      <div class="panel">
        <div class="panel-head">
          <div><div class="panel-title">${WS.t("indTitle")}</div><div class="panel-sub">${WS.t("indSub")}</div></div>
        </div>
        <div id="chart-clim-ind" class="chart-box"></div>
      </div>
    `;

    document.getElementById("clim-metric").onchange = (e) => { cl.metric = e.target.value; WS.drawYoYChart(daily, years, nowY); };
    document.getElementById("clim-year").onchange = (e) => { cl.compareYear = e.target.value; WS.drawYoYChart(daily, years, nowY); };
    document.getElementById("clim-hm").onchange = (e) => { cl.hmMode = e.target.value; WS.drawHeatmapChart(); };

    WS.drawYoYChart(daily, years, nowY);
    await WS.drawHeatmapChart();
    WS.drawIndicatorsChart(daily, years);
  };

  WS.drawYoYChart = function (daily, years, nowY) {
    const chart = WS.getChart("chart-clim-yoy");
    if (!chart) return;
    const ct = WS.chartTheme();
    const cl = WS.state.clim;

    const doyLabels = [];
    const mDays = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    const mNames = WS.t("monthsShort");
    for (let m = 0; m < 12; m++) {
      for (let d = 1; d <= mDays[m]; d++) {
        const mm = String(m + 1).padStart(2, "0");
        const dd = String(d).padStart(2, "0");
        doyLabels.push(mm + "-" + dd);
      }
    }

    const byYear = {};
    years.forEach((y) => { byYear[y] = {}; });
    daily.forEach((r) => {
      const y = r.ts.slice(0, 4);
      const md = r.ts.slice(5, 10);
      if (md === "02-29" || !byYear[y]) return;
      byYear[y][md] = r;
    });

    const yearSeries = {};
    years.forEach((y) => {
      let cum = 0;
      const raw = doyLabels.map((md) => {
        const r = byYear[y][md];
        if (!r) return null;
        if (cl.metric === "rainCum") {
          cum += r.rain || 0;
          return +cum.toFixed(1);
        }
        if (cl.metric === "tmax") return r.tmax;
        if (cl.metric === "tmin") return r.tmin;
        return r.temp;
      });
      if (cl.metric === "tempSmooth") {
        yearSeries[y] = raw.map((v, idx) => {
          if (v === null) return null;
          let s = 0, c = 0;
          for (let k = Math.max(0, idx - 3); k <= Math.min(raw.length - 1, idx + 3); k++) {
            if (raw[k] !== null) { s += raw[k]; c++; }
          }
          return c ? +(s / c).toFixed(2) : null;
        });
      } else {
        yearSeries[y] = raw;
      }
    });

    const climMean = [];
    for (let i = 0; i < 365; i++) {
      const vals = years.map((y) => yearSeries[y][i]).filter((v) => v !== null);
      if (!vals.length) { climMean.push(null); continue; }
      const avg = vals.reduce((a, b) => a + b, 0) / vals.length;
      climMean.push(+avg.toFixed(1));
    }

    const unit = cl.metric === "rainCum" ? "mm" : "°C";
    const series = [
      { name: "Ø 2017–2026", type: "line", data: climMean, symbol: "none", lineStyle: { width: 2.2, type: "dashed", color: "#94a3b8" }, itemStyle: { color: "#94a3b8" }, z: 8 }
    ];

    years.forEach((y) => {
      const isNow = y === nowY;
      const isCmp = y === cl.compareYear;
      series.push({
        name: y,
        type: "line",
        data: yearSeries[y],
        symbol: "none",
        lineStyle: {
          width: isNow ? 3.2 : isCmp ? 2.4 : 1,
          color: isNow ? "#38bdf8" : isCmp ? "#fbbf24" : "rgba(148,163,184,0.25)"
        },
        itemStyle: { color: isNow ? "#38bdf8" : isCmp ? "#fbbf24" : "#64748b" },
        z: isNow ? 10 : isCmp ? 9 : 2
      });
    });

    chart.setOption({
      backgroundColor: "transparent",
      tooltip: { trigger: "axis", backgroundColor: ct.tooltipBg, borderColor: ct.border, textStyle: { color: ct.text, fontSize: 12 } },
      legend: { top: 0, textStyle: { color: ct.text, fontSize: 11 }, data: ["Ø 2017–2026", nowY, cl.compareYear] },
      grid: { left: 52, right: 24, top: 38, bottom: 48 },
      xAxis: {
        type: "category",
        data: doyLabels.map((md) => mNames[parseInt(md.slice(0, 2), 10) - 1] + " " + parseInt(md.slice(3, 5), 10)),
        axisLabel: { color: ct.muted, interval: 29 },
        axisLine: { lineStyle: { color: ct.border } }
      },
      yAxis: { type: "value", name: unit, axisLabel: { color: ct.muted }, splitLine: { lineStyle: { color: ct.grid } } },
      dataZoom: [{ type: "inside" }, { type: "slider", height: 20, bottom: 8, textStyle: { color: ct.muted } }],
      series: series
    }, true);
  };

  WS.drawHeatmapChart = async function () {
    const chart = WS.getChart("chart-clim-heatmap");
    if (!chart) return;
    const ct = WS.chartTheme();
    const mode = WS.state.clim.hmMode;
    const nowY = new Date().getFullYear();
    const mRows = await WS.fetchSeries("20161101000000-" + nowY + "1231235959", "month1", false);

    const years = [];
    mRows.forEach((r) => {
      const y = r.ts.slice(0, 4);
      if (!years.includes(y)) years.push(y);
    });
    years.sort();

    const monthClimo = new Array(12).fill(0);
    const monthCnt = new Array(12).fill(0);
    mRows.forEach((r) => {
      const y = +r.ts.slice(0, 4);
      const m = parseInt(r.ts.slice(5, 7), 10) - 1;
      if (y >= 2017 && r.temp !== null) {
        monthClimo[m] += r.temp;
        monthCnt[m]++;
      }
    });
    for (let m = 0; m < 12; m++) monthClimo[m] = monthCnt[m] ? monthClimo[m] / monthCnt[m] : 0;

    const data = [];
    let vmin = 999, vmax = -999;
    mRows.forEach((r) => {
      const yi = years.indexOf(r.ts.slice(0, 4));
      const mi = parseInt(r.ts.slice(5, 7), 10) - 1;
      let val = null;
      if (mode === "anom" && r.temp !== null) val = +(r.temp - monthClimo[mi]).toFixed(1);
      else if (mode === "temp") val = r.temp;
      else if (mode === "rain") val = r.rain;
      else if (mode === "tmax") val = r.tmax;
      else if (mode === "tmin") val = r.tmin;
      if (val !== null) {
        if (val < vmin) vmin = val;
        if (val > vmax) vmax = val;
        data.push([mi, yi, val]);
      }
    });

    const colors = mode === "rain"
      ? ["#eff6ff", "#93c5fd", "#3b82f6", "#1d4ed8", "#1e3a8a"]
      : ["#2563eb", "#60a5fa", "#e2e8f0", "#fb923c", "#dc2626"];
    if (mode === "anom") {
      const lim = Math.max(Math.abs(vmin), Math.abs(vmax), 3.5);
      vmin = -lim;
      vmax = lim;
    }

    chart.setOption({
      backgroundColor: "transparent",
      tooltip: {
        position: "top", backgroundColor: ct.tooltipBg, borderColor: ct.border, textStyle: { color: ct.text },
        formatter: (p) => `${years[p.value[1]]}-${String(p.value[0] + 1).padStart(2, "0")}: <b>${p.value[2]} ${mode === "rain" ? "mm" : "°C"}</b>`
      },
      grid: { left: 56, right: 24, top: 16, bottom: 72 },
      xAxis: { type: "category", data: WS.t("monthsShort"), axisLabel: { color: ct.text }, splitArea: { show: true } },
      yAxis: { type: "category", data: years, axisLabel: { color: ct.text } },
      visualMap: {
        min: vmin, max: vmax, calculable: true, orient: "horizontal", left: "center", bottom: 0,
        inRange: { color: colors }, textStyle: { color: ct.muted }
      },
      series: [{
        type: "heatmap", data: data,
        label: { show: true, fontSize: 10, color: "#0f172a", formatter: (p) => (mode === "anom" && p.value[2] > 0 ? "+" + p.value[2] : p.value[2]) },
        itemStyle: { borderColor: ct.border, borderWidth: 1 }
      }]
    }, true);
  };

  WS.drawIndicatorsChart = function (daily, years) {
    const chart = WS.getChart("chart-clim-ind");
    if (!chart) return;
    const ct = WS.chartTheme();
    const stats = {};
    years.forEach((y) => { stats[y] = { hot: 0, sum: 0, frost: 0, ice: 0, wet: 0, heavy: 0 }; });
    daily.forEach((r) => {
      const s = stats[r.ts.slice(0, 4)];
      if (!s) return;
      if (r.tmax !== null && r.tmax >= 30) s.hot++;
      if (r.tmax !== null && r.tmax >= 25) s.sum++;
      if (r.tmin !== null && r.tmin < 0) s.frost++;
      if (r.tmax !== null && r.tmax < 0) s.ice++;
      if (r.rain !== null && r.rain >= 1) s.wet++;
      if (r.rain !== null && r.rain >= 20) s.heavy++;
    });

    chart.setOption({
      backgroundColor: "transparent",
      tooltip: { trigger: "axis", axisPointer: { type: "shadow" }, backgroundColor: ct.tooltipBg, borderColor: ct.border, textStyle: { color: ct.text } },
      legend: { top: 0, textStyle: { color: ct.text, fontSize: 11 } },
      grid: { left: 48, right: 24, top: 38, bottom: 32 },
      xAxis: { type: "category", data: years, axisLabel: { color: ct.text } },
      yAxis: { type: "value", name: "Tage / Days", axisLabel: { color: ct.muted }, splitLine: { lineStyle: { color: ct.grid } } },
      series: [
        { name: WS.t("summerDays"), type: "bar", data: years.map((y) => stats[y].sum), itemStyle: { color: "#fb923c" } },
        { name: WS.t("hotDays"), type: "bar", data: years.map((y) => stats[y].hot), itemStyle: { color: "#ef4444" } },
        { name: WS.t("frostDays"), type: "bar", data: years.map((y) => stats[y].frost), itemStyle: { color: "#60a5fa" } },
        { name: WS.t("iceDays"), type: "bar", data: years.map((y) => stats[y].ice), itemStyle: { color: "#38bdf8" } },
        { name: WS.t("wetDays"), type: "bar", data: years.map((y) => stats[y].wet), itemStyle: { color: "#34d399" } }
      ]
    }, true);
  };

  WS.renderRecordsTab = async function () {
    const box = document.getElementById("view-container");
    const rc = WS.state.rec;
    const rec = (WS.state.live && WS.state.live.records) || { month: {}, year: {}, alltime: {} };

    box.innerHTML = `
      <div class="panel">
        <div class="panel-head"><div class="panel-title">${WS.t("recSummaryTitle")}</div></div>
        <div class="rec-grid">
          ${["alltime", "year", "month"].map((scope) => {
            const s = rec[scope] || {};
            const title = scope === "alltime" ? WS.t("colAlltime") : scope === "year" ? WS.t("colYear") : WS.t("colMonth");
            return `
              <div class="rec-item">
                <h4>${title}</h4>
                <div class="rec-row"><span>Temp Max</span><span><strong style="color:var(--red)">${WS.fmt(s.tmax, 1, "°C")}</strong> <span class="jump-link" data-jump="${s.tmax_t || ""}">${(s.tmax_t || "").slice(0, 10)}</span></span></div>
                <div class="rec-row"><span>Temp Min</span><span><strong style="color:var(--blue)">${WS.fmt(s.tmin, 1, "°C")}</strong> <span class="jump-link" data-jump="${s.tmin_t || ""}">${(s.tmin_t || "").slice(0, 10)}</span></span></div>
                <div class="rec-row"><span>Heat Index Max</span><span><strong>${WS.fmt(s.heat, 1, "°C")}</strong></span></div>
                <div class="rec-row"><span>Windchill Min</span><span><strong style="color:#38bdf8">${WS.fmt(s.chill, 1, "°C")}</strong> <span class="jump-link" data-jump="${s.chill_t || ""}">${(s.chill_t || "").slice(0, 10)}</span></span></div>
                <div class="rec-row"><span>Max Gust</span><span><strong style="color:var(--amber)">${WS.fmt(s.gust, 1, "km/h")}</strong> <span class="jump-link" data-jump="${s.gust_t || ""}">${(s.gust_t || "").slice(0, 10)}</span></span></div>
                <div class="rec-row"><span>Rain Rate Max</span><span><strong style="color:#60a5fa">${WS.fmt(s.rrate, 1, "mm/h")}</strong> <span class="jump-link" data-jump="${s.rrate_t || ""}">${(s.rrate_t || "").slice(0, 10)}</span></span></div>
                <div class="rec-row"><span>Pressure Max</span><span><strong>${WS.fmt(s.pmax, 1, "hPa")}</strong> <span class="jump-link" data-jump="${s.pmax_t || ""}">${(s.pmax_t || "").slice(0, 10)}</span></span></div>
                <div class="rec-row"><span>Pressure Min</span><span><strong>${WS.fmt(s.pmin, 1, "hPa")}</strong> <span class="jump-link" data-jump="${s.pmin_t || ""}">${(s.pmin_t || "").slice(0, 10)}</span></span></div>
              </div>
            `;
          }).join("")}
        </div>
      </div>

      <div class="panel">
        <div class="panel-head">
          <div><div class="panel-title">${WS.t("topDaysTitle")}</div></div>
          <div class="toolbar-group">
            <button class="pill-btn ${rc.rankCat === "warm" ? "active" : ""}" data-rcat="warm">${WS.t("rankWarm")}</button>
            <button class="pill-btn ${rc.rankCat === "cold" ? "active" : ""}" data-rcat="cold">${WS.t("rankCold")}</button>
            <button class="pill-btn ${rc.rankCat === "wet" ? "active" : ""}" data-rcat="wet">${WS.t("rankWet")}</button>
            <button class="pill-btn ${rc.rankCat === "wind" ? "active" : ""}" data-rcat="wind">${WS.t("rankWind")}</button>
          </div>
        </div>
        <div id="top-days-wrap" class="table-wrap"></div>
      </div>

      <div class="panel">
        <div class="panel-head">
          <div><div class="panel-title">${WS.t("recTableTitle")}</div></div>
          <div class="toolbar-group">
            <label>${WS.t("recScale")}</label>
            <select id="rec-scale" class="inp">
              <option value="month1" ${rc.scale === "month1" ? "selected" : ""}>${WS.t("scaleMonth")}</option>
              <option value="year1" ${rc.scale === "year1" ? "selected" : ""}>${WS.t("scaleYear")}</option>
            </select>
            <label>${WS.t("filterMonth")}</label>
            <select id="rec-mfilter" class="inp" ${rc.scale === "year1" ? "disabled" : ""}>
              <option value="all">${WS.t("allMonths")}</option>
              ${WS.t("monthsShort").map((m, idx) => {
                const v = String(idx + 1).padStart(2, "0");
                return `<option value="${v}" ${rc.monthFilter === v ? "selected" : ""}>${v} – ${m}</option>`;
              }).join("")}
            </select>
          </div>
        </div>
        <div id="rec-table-wrap" class="table-wrap"></div>
      </div>
    `;

    box.querySelectorAll("[data-jump]").forEach((el) => {
      el.onclick = () => WS.inspectSpecificDay(el.getAttribute("data-jump"));
    });
    box.querySelectorAll("[data-rcat]").forEach((btn) => {
      btn.onclick = () => { rc.rankCat = btn.getAttribute("data-rcat"); WS.renderRecordsTab(); };
    });
    document.getElementById("rec-scale").onchange = (e) => { rc.scale = e.target.value; WS.populateArchiveTable(); };
    document.getElementById("rec-mfilter").onchange = (e) => { rc.monthFilter = e.target.value; WS.populateArchiveTable(); };

    const daily = await WS.ensureDaily10Y();
    WS.populateTopDays(daily);
    await WS.populateArchiveTable();
  };

  WS.populateTopDays = function (daily) {
    const cat = WS.state.rec.rankCat;
    const copy = daily.filter((r) => (cat === "warm" ? r.tmax !== null : cat === "cold" ? r.tmin !== null : cat === "wet" ? r.rain !== null : r.gust !== null));
    copy.sort((a, b) => {
      if (cat === "warm") return b.tmax - a.tmax;
      if (cat === "cold") return a.tmin - b.tmin;
      if (cat === "wet") return b.rain - a.rain;
      return b.gust - a.gust;
    });
    const top = copy.slice(0, 15);
    const wrap = document.getElementById("top-days-wrap");
    if (!wrap) return;
    wrap.innerHTML = `
      <table class="data-tbl">
        <thead><tr><th>#</th><th>Date</th><th>Temp Max</th><th>Temp Min</th><th>Temp Ø</th><th>Rain</th><th>Max Gust</th><th>Pressure</th><th></th></tr></thead>
        <tbody>
          ${top.map((r, i) => `
            <tr>
              <td><strong>${i + 1}</strong></td>
              <td><strong>${r.ts.slice(0, 10)}</strong></td>
              <td style="color:var(--red);font-weight:${cat === "warm" ? "700" : "400"}">${WS.fmt(r.tmax, 1, "°C")}</td>
              <td style="color:var(--blue);font-weight:${cat === "cold" ? "700" : "400"}">${WS.fmt(r.tmin, 1, "°C")}</td>
              <td>${WS.fmt(r.temp, 1, "°C")}</td>
              <td style="color:#38bdf8;font-weight:${cat === "wet" ? "700" : "400"}">${WS.fmt(r.rain, 1, "mm")}</td>
              <td style="color:var(--amber);font-weight:${cat === "wind" ? "700" : "400"}">${WS.fmt(r.gust, 1, "km/h")}</td>
              <td>${WS.fmt(r.press, 1, "hPa")}</td>
              <td><span class="jump-link" data-day="${r.ts.slice(0, 10)}">${WS.t("inspectDay")}</span></td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    `;
    wrap.querySelectorAll("[data-day]").forEach((el) => {
      el.onclick = () => WS.inspectSpecificDay(el.getAttribute("data-day"));
    });
  };

  WS.populateArchiveTable = async function () {
    const rc = WS.state.rec;
    const rows = await WS.fetchRecordsTable(rc.scale);
    let list = rows.slice();
    if (rc.scale === "month1" && rc.monthFilter !== "all") {
      list = list.filter((r) => r.period.slice(5, 7) === rc.monthFilter);
    }
    const cols = ["period", "tmean", "tmax", "tmin", "rain", "raindays", "gustmax", "ratemax", "pmax", "pmin"];
    const key = cols[rc.sortCol] || "period";
    list.sort((a, b) => {
      const va = a[key], vb = b[key];
      if (va === vb) return 0;
      if (va === null) return 1;
      if (vb === null) return -1;
      return rc.sortAsc ? (va > vb ? 1 : -1) : (va < vb ? 1 : -1);
    });

    const wrap = document.getElementById("rec-table-wrap");
    if (!wrap) return;
    const headers = ["Period", "Temp Ø", "Temp Max", "Temp Min", "Rain (mm)", "Rain Days", "Max Gust", "Max Rate", "Press Max", "Press Min"];
    wrap.innerHTML = `
      <table class="data-tbl">
        <thead>
          <tr>${headers.map((h, idx) => `<th data-scol="${idx}">${h}${rc.sortCol === idx ? (rc.sortAsc ? " ▲" : " ▼") : ""}</th>`).join("")}</tr>
        </thead>
        <tbody>
          ${list.map((r) => `
            <tr>
              <td><strong>${r.period}</strong></td>
              <td>${WS.fmt(r.tmean, 1, "°C")}</td>
              <td><span style="color:var(--red);font-weight:600">${WS.fmt(r.tmax, 1, "°C")}</span> <small class="jump-link" data-day="${r.tmax_t}">${(r.tmax_t || "").slice(5, 10)}</small></td>
              <td><span style="color:var(--blue);font-weight:600">${WS.fmt(r.tmin, 1, "°C")}</span> <small class="jump-link" data-day="${r.tmin_t}">${(r.tmin_t || "").slice(5, 10)}</small></td>
              <td style="color:#38bdf8;font-weight:600">${WS.fmt(r.rain, 1)}</td>
              <td>${WS.fmt(r.raindays, 0)}</td>
              <td><span style="color:var(--amber)">${WS.fmt(r.gustmax, 1, "km/h")}</span> <small class="jump-link" data-day="${r.gustmax_t}">${(r.gustmax_t || "").slice(5, 10)}</small></td>
              <td>${WS.fmt(r.ratemax, 1, "mm/h")}</td>
              <td>${WS.fmt(r.pmax, 1)}</td>
              <td>${WS.fmt(r.pmin, 1)}</td>
            </tr>
          `).join("")}
        </tbody>
      </table>
    `;
    wrap.querySelectorAll("[data-scol]").forEach((th) => {
      th.onclick = () => {
        const c = +th.getAttribute("data-scol");
        if (rc.sortCol === c) rc.sortAsc = !rc.sortAsc;
        else { rc.sortCol = c; rc.sortAsc = false; }
        WS.populateArchiveTable();
      };
    });
    wrap.querySelectorAll("[data-day]").forEach((el) => {
      el.onclick = () => WS.inspectSpecificDay(el.getAttribute("data-day"));
    });
  };

  WS.renderShell = function () {
    document.documentElement.setAttribute("data-theme", WS.state.theme);
    const live = WS.state.live || {};
    document.getElementById("lbl-title").textContent = WS.t("title");
    document.getElementById("lbl-sub").textContent = WS.t("subtitle");
    document.getElementById("lbl-updated").textContent = WS.t("updated") + ": " + (live.updated || "–");
    document.getElementById("btn-back-wp").textContent = WS.t("backWp");
    document.getElementById("btn-refresh").textContent = "↻ " + WS.t("refresh");
    document.getElementById("btn-lang").textContent = WS.state.lang === "de" ? "DE · EN" : "EN · DE";
    document.getElementById("btn-theme").textContent = WS.state.theme === "dark" ? "☀ Light" : "☾ Dark";

    const tabs = [
      ["live", WS.t("tabLive")],
      ["explorer", WS.t("tabExplorer")],
      ["climate", WS.t("tabClimate")],
      ["records", WS.t("tabRecords")]
    ];
    const nav = document.getElementById("nav-tabs");
    nav.innerHTML =
      tabs.map(([id, lbl]) => `<button class="tab-btn ${WS.state.tab === id ? "active" : ""}" data-tab="${id}">${lbl}</button>`).join("") +
      `<a href="forecast.html?theme=${WS.state.theme}" class="tab-btn" style="text-decoration:none;display:inline-flex;align-items:center;justify-content:center">${WS.t("tabForecast")}</a>`;
    nav.querySelectorAll("[data-tab]").forEach((b) => {
      b.onclick = () => WS.switchTab(b.getAttribute("data-tab"));
    });
  };

  WS.switchTab = function (tabId) {
    WS.state.tab = tabId;
    try {
      const u = new URL(window.location.href);
      u.searchParams.set('tab', tabId);
      u.searchParams.set('lang', WS.state.lang);
      u.searchParams.set('theme', WS.state.theme);
      history.replaceState(null, '', u.toString());
    } catch (e) {}
    Object.values(WS.state.charts).forEach((c) => { try { c.dispose(); } catch (e) {} });
    WS.state.charts = {};
    WS.renderShell();
    if (tabId === "explorer") WS.renderExplorerTab();
    else if (tabId === "climate") WS.renderClimateTab();
    else if (tabId === "records") WS.renderRecordsTab();
    else WS.renderLiveTab();
  };

  WS.boot = async function () {
    document.getElementById("btn-lang").onclick = () => {
      WS.state.lang = WS.state.lang === "de" ? "en" : "de";
      localStorage.setItem("ws_lang", WS.state.lang);
      WS.switchTab(WS.state.tab);
    };
    document.getElementById("btn-theme").onclick = () => {
      WS.state.theme = WS.state.theme === "dark" ? "light" : "dark";
      localStorage.setItem("ws_theme", WS.state.theme);
      WS.switchTab(WS.state.tab);
    };
    document.getElementById("btn-refresh").onclick = async () => {
      WS.state.seriesCache = {};
      const txt = await WS.mpFetchText(window.__WS_CFG__.liveUrl + "&fresh=1");
      WS.state.live = JSON.parse(txt);
      WS.switchTab(WS.state.tab);
    };
    window.addEventListener("resize", () => {
      Object.values(WS.state.charts).forEach((c) => { try { c.resize(); } catch (e) {} });
    });
    if (!WS.state.live) {
      const txt = await WS.mpFetchText(window.__WS_CFG__.liveUrl);
      WS.state.live = JSON.parse(txt);
    }
    WS.switchTab(WS.state.tab);
  };
})();

window.addEventListener('DOMContentLoaded', () => window.WS.boot());
