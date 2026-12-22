// Custom crisp meteorological SVG symbols & bilingual labels for Forecast Dashboard
(function () {
  const FC = (window.FC = window.FC || {});

  FC.I18N = {
    de: {
      siteTitle: "Wetter Spiegel bei Bern",
      siteSub: "Hochaufgelöste Punkt- & Ensemble-Prognose · ICON-CH1 (1 km) · ICON-CH2 (2.1 km) · Lokalprognose",
      navLive: "Live & Aktuell",
      navExp: "Zeitreihen-Explorer",
      navClim: "Klimavergleich",
      navRec: "Stationsrekorde",
      navFc: "Prognose (ICON-EPS)",
      allDays: "Übersicht",
      horizonLbl: "Prognose-Modus:",
      modeSeamless: "Kombi (CH1 1km + CH2 2.1km + Punkt)",
      modeCh1: "⚡ Kurzfrist 33h (ICON-CH1 · 1.0 km)",
      modeCh2: "5-Tage Ensemble (ICON-CH2 · 2.1 km)",
      modeLocal: "9-Tage Punktprognose (Lokal)",
      modeCompare: "⚖ Standort-Vergleich",
      layersLbl: "Ebenen:",
      lyrPoint: "Punktprognose (Lokal)",
      lyrCh1: "ICON-CH1 (1.0 km)",
      lyrCh2: "ICON-CH2 (2.1 km)",
      lyrSpread: "P10–P90 Streuung",
      lyrSpaghetti: "Member-Spaghetti",
      lyrLapse: "Höhenkorrektur (-0.6°C/100m)",
      liveBtn: "↻ Live-Update",
      liveFetching: "Aktualisiere …",
      hoverHint: "Bewege die Maus über ein Diagramm (oder klicke oben auf einen Wochentag) für synchronisierte Stundenwerte.",
      tempTitle: "Temperatur, Sonnenschein & Wetterverlauf",
      tempSub: "Stündliche Wettersymbole · Sonnenscheindauer (min/h) · Punktprognose & ICON-EPS Streuungsband",
      precipTitle: "Niederschlag, Phase (Regen / Schnee) & Wahrscheinlichkeit",
      precipSub: "Farbcodiert nach Phase (Blau = Regen, Türkis = Schnee, Violett = Graupel) · P10–P90 Unsicherheit & PoP (%)",
      windTitle: "Windgeschwindigkeit, Böenspitzen & Windrichtung",
      windSub: "10 m Mittelwind, Spitzenböen (VMAX_10M) mit P10–P90 Band & Richtungspfeilen",
      detailLevels: "⛰ Schneefall- & 0°C-Grenze",
      detailClouds: "☁ Wolkenstockwerke & Sicht",
      detailPress: "📈 Luftdruck-Spaghetti (hPa)",
      detailTable: "📋 Tages-Übersichtstabelle",
      siteElevLine: "Standorthöhe",
      snowLimit: "Schneefallgrenze",
      zeroIso: "Nullgradgrenze (0°C)",
      pointFc: "Punktprognose (Lokal)",
      rainLbl: "Regen",
      snowLbl: "Schnee",
      sleetLbl: "Schneeregen/Graupel",
      sunLbl: "Sonne (min/h)",
      popLbl: "Niederschlags-Wahrsch.",
      gustLbl: "Böenspitze",
      windLbl: "Mittelwind",
      cmpLeft: "Standort A:",
      cmpRight: "Standort B:",
      dow: ["So", "Mo", "Di", "Mi", "Do", "Fr", "Sa"],
      months: ["Jan", "Feb", "Mär", "Apr", "Mai", "Jun", "Jul", "Aug", "Sep", "Okt", "Nov", "Dez"],
      today: "Heute"
    },
    en: {
      siteTitle: "Wetter Spiegel near Bern",
      siteSub: "High-Resolution Point & Ensemble Forecast · ICON-CH1 (1 km) · ICON-CH2 (2.1 km) · Local Point",
      navLive: "Live & Today",
      navExp: "Time-Series Explorer",
      navClim: "Climate Comparison",
      navRec: "Station Records",
      navFc: "Forecast (ICON-EPS)",
      allDays: "Full Horizon",
      horizonLbl: "Forecast Mode:",
      modeSeamless: "Seamless (CH1 1km + CH2 2.1km + Point)",
      modeCh1: "⚡ Short-Range 33h (ICON-CH1 · 1.0 km)",
      modeCh2: "5-Day Ensemble (ICON-CH2 · 2.1 km)",
      modeLocal: "9-Day Point Forecast (Local)",
      modeCompare: "⚖ Multi-Site Compare",
      layersLbl: "Layers:",
      lyrPoint: "Point Forecast (Local)",
      lyrCh1: "ICON-CH1 (1.0 km)",
      lyrCh2: "ICON-CH2 (2.1 km)",
      lyrSpread: "P10–P90 Plume",
      lyrSpaghetti: "Member Spaghetti",
      lyrLapse: "Elevation Lapse Adj. (-0.6°C/100m)",
      liveBtn: "↻ Live Refresh",
      liveFetching: "Refreshing …",
      hoverHint: "Hover over any panel (or click a day card above) for synchronized hourly ensemble & point readings.",
      tempTitle: "Temperature, Sunshine & Weather Symbols",
      tempSub: "Hourly weather icons · Sunshine duration (min/h) · Post-processed Point Forecast & ICON-EPS plume",
      precipTitle: "Precipitation, Phase (Rain / Snow) & Probability",
      precipSub: "Phase-coded bars (Blue = Rain, Cyan = Snow, Violet = Graupel/Sleet) · P10–P90 spread & PoP (%)",
      windTitle: "Wind Speed, Peak Gusts & Direction Arrows",
      windSub: "10 m mean wind, peak gusts (VMAX_10M) with P10–P90 band & directional vectors",
      detailLevels: "⛰ Snowfall Limit & 0°C Level",
      detailClouds: "☁ Cloud Layers & Visibility",
      detailPress: "📈 Pressure Spaghetti (hPa)",
      detailTable: "📋 Daily Summary Digest",
      siteElevLine: "Site Elevation",
      snowLimit: "Snowfall Limit",
      zeroIso: "Freezing Level (0°C)",
      pointFc: "Point Forecast (Local)",
      rainLbl: "Rain",
      snowLbl: "Snow",
      sleetLbl: "Sleet/Graupel",
      sunLbl: "Sunshine (min/h)",
      popLbl: "Precip Prob.",
      gustLbl: "Peak Gust",
      windLbl: "Mean Wind",
      cmpLeft: "Location A:",
      cmpRight: "Location B:",
      dow: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
      months: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
      today: "Today"
    }
  };

  // Distinct, clean geometric vector SVG weather icons (inspired by modern Alpine weather iconography, custom drawn)
  const SVG_DEFS = {
    clear_day: `<svg viewBox="0 0 36 36" fill="none"><circle cx="18" cy="18" r="7.5" fill="#fbbf24"/><g stroke="#fbbf24" stroke-width="2.2" stroke-linecap="round"><line x1="18" y1="4" x2="18" y2="7.5"/><line x1="18" y1="28.5" x2="18" y2="32"/><line x1="4" y1="18" x2="7.5" y2="18"/><line x1="28.5" y1="18" x2="32" y2="18"/><line x1="8.1" y1="8.1" x2="10.6" y2="10.6"/><line x1="25.4" y1="25.4" x2="27.9" y2="27.9"/><line x1="27.9" y1="8.1" x2="25.4" y2="10.6"/><line x1="10.6" y1="25.4" x2="8.1" y2="27.9"/></g></svg>`,
    clear_night: `<svg viewBox="0 0 36 36" fill="none"><path d="M23.5 24.5A9.5 9.5 0 0 1 14 11a9.5 9.5 0 0 1 .9-4A9.8 9.8 0 1 0 28 21.5a9.4 9.4 0 0 1-4.5 3z" fill="#93c5fd"/></svg>`,
    partly_day: `<svg viewBox="0 0 36 36" fill="none"><circle cx="13.5" cy="14" r="5.8" fill="#fbbf24"/><g stroke="#fbbf24" stroke-width="1.9" stroke-linecap="round"><line x1="13.5" y1="4" x2="13.5" y2="6.2"/><line x1="4" y1="14" x2="6.2" y2="14"/><line x1="6.8" y1="7.3" x2="8.4" y2="8.9"/><line x1="20.2" y1="7.3" x2="18.6" y2="8.9"/></g><path d="M13 26.5h13.2a5.2 5.2 0 0 0 .4-10.4 7 7 0 0 0-13.4-1.5A5.5 5.5 0 0 0 13 26.5z" fill="#cbd5e1"/></svg>`,
    partly_night: `<svg viewBox="0 0 36 36" fill="none"><path d="M16 14.5A6 6 0 0 1 11 6a6.2 6.2 0 1 0 8.5 8.2" fill="#93c5fd"/><path d="M12.5 27h13.5a5 5 0 0 0 .3-10 6.8 6.8 0 0 0-13.1-1.4A5.3 5.3 0 0 0 12.5 27z" fill="#94a3b8"/></svg>`,
    cloudy: `<svg viewBox="0 0 36 36" fill="none"><path d="M10.5 26.5h15.5a5.8 5.8 0 0 0 .4-11.5 7.8 7.8 0 0 0-15-1.8A6 6 0 0 0 10.5 26.5z" fill="#94a3b8"/></svg>`,
    fog: `<svg viewBox="0 0 36 36" fill="none"><path d="M10 21h16a4.8 4.8 0 0 0 .3-9.5 6.5 6.5 0 0 0-12.5-1.4A5 5 0 0 0 10 21z" fill="#94a3b8" opacity="0.75"/><g stroke="#cbd5e1" stroke-width="2" stroke-linecap="round"><line x1="8" y1="25" x2="28" y2="25"/><line x1="10" y1="29" x2="26" y2="29"/></g></svg>`,
    rain_light: `<svg viewBox="0 0 36 36" fill="none"><path d="M10.5 22.5h15a5.2 5.2 0 0 0 .3-10.3 7 7 0 0 0-13.5-1.5A5.4 5.4 0 0 0 10.5 22.5z" fill="#94a3b8"/><g stroke="#38bdf8" stroke-width="2.1" stroke-linecap="round"><line x1="14.5" y1="25.5" x2="13" y2="30"/><line x1="21.5" y1="25.5" x2="20" y2="30"/></g></svg>`,
    rain_heavy: `<svg viewBox="0 0 36 36" fill="none"><path d="M10.5 22h15a5.2 5.2 0 0 0 .3-10.3 7 7 0 0 0-13.5-1.5A5.4 5.4 0 0 0 10.5 22z" fill="#64748b"/><g stroke="#3b82f6" stroke-width="2.2" stroke-linecap="round"><line x1="12" y1="25" x2="10" y2="31"/><line x1="18" y1="25" x2="16" y2="31"/><line x1="24" y1="25" x2="22" y2="31"/></g></svg>`,
    snow: `<svg viewBox="0 0 36 36" fill="none"><path d="M10.5 22h15a5.2 5.2 0 0 0 .3-10.3 7 7 0 0 0-13.5-1.5A5.4 5.4 0 0 0 10.5 22z" fill="#94a3b8"/><g fill="#22d3ee"><circle cx="13" cy="26.5" r="1.8"/><circle cx="18.5" cy="29.5" r="1.8"/><circle cx="23.5" cy="26.5" r="1.8"/></g></svg>`,
    sleet: `<svg viewBox="0 0 36 36" fill="none"><path d="M10.5 22h15a5.2 5.2 0 0 0 .3-10.3 7 7 0 0 0-13.5-1.5A5.4 5.4 0 0 0 10.5 22z" fill="#94a3b8"/><line x1="13.5" y1="25" x2="12" y2="30.5" stroke="#38bdf8" stroke-width="2.1" stroke-linecap="round"/><circle cx="21.5" cy="28" r="2" fill="#c084fc"/></svg>`,
    thunder: `<svg viewBox="0 0 36 36" fill="none"><path d="M10.5 21.5h15a5.2 5.2 0 0 0 .3-10.3 7 7 0 0 0-13.5-1.5A5.4 5.4 0 0 0 10.5 21.5z" fill="#64748b"/><polygon points="19,22 14.5,28.5 18.2,28.5 16.8,33.5 22.5,26.5 18.8,26.5" fill="#fbbf24"/></svg>`
  };

  FC.classifyWeatherIcon = function (opts) {
    const { clct = 50, sunMin = 0, precip = 0, snow = 0, temp = 8, visKm = 20, dbz = 0, hour = 12, jww = null } = opts;
    const isNight = hour < 7 || hour >= 20;

    // If MeteoSwiss jww003i0 or WMO code is provided when model variables aren't available
    if (precip >= 0.15) {
      if (dbz >= 42) return SVG_DEFS.thunder;
      const snowFrac = snow > 0 ? snow / Math.max(precip, 0.01) : (temp <= 0.4 ? 1 : temp <= 1.6 ? 0.5 : 0);
      if (snowFrac >= 0.65) return SVG_DEFS.snow;
      if (snowFrac >= 0.25) return SVG_DEFS.sleet;
      return precip >= 1.8 ? SVG_DEFS.rain_heavy : SVG_DEFS.rain_light;
    }
    if (jww !== null && precip < 0.15) {
      // MeteoSwiss symbol 1..142 / WMO codes
      const c = jww > 100 ? jww - 100 : jww;
      if (c === 27 || c === 28 || (visKm !== null && visKm < 1.2)) return SVG_DEFS.fog;
      if (c <= 2) return isNight ? SVG_DEFS.clear_night : SVG_DEFS.clear_day;
      if (c <= 4) return isNight ? SVG_DEFS.partly_night : SVG_DEFS.partly_day;
      if (c === 5) return SVG_DEFS.cloudy;
    }
    if (visKm !== null && visKm < 1.2) return SVG_DEFS.fog;
    if (!isNight && sunMin >= 42 && clct < 35) return SVG_DEFS.clear_day;
    if (isNight && clct < 25) return SVG_DEFS.clear_night;
    if ((!isNight && sunMin >= 12) || clct < 75) return isNight ? SVG_DEFS.partly_night : SVG_DEFS.partly_day;
    return SVG_DEFS.cloudy;
  };
})();
