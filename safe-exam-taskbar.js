/*!
 * SEB-style taskbar overlay (decorative, self-contained).
 *
 * Renders a fixed bottom bar that looks like Safe Exam Browser's lockdown
 * taskbar: https://github.com/SafeExamBrowser/seb-win-refactoring (MPL-2.0).
 * The battery, power-button and audio vector paths/colors are taken from
 * that project's own XAML resources; the app icon is SEB's actual
 * Images/SafeExamBrowser.ico, embedded below as a base64 PNG data URL.
 *
 * Usage: drop this file in with a plain <script src="seb-taskbar-overlay.js">
 * (or inline it) — it injects its own <style> and the bar on load, no
 * markup or dependencies required. Everything is dummy/decorative: the
 * clock is the only value that's actually live; battery/volume/quit have
 * no connection to the real system.
 * 
 * this thing is completly ai generated if you need it for something you can just put it into the browser console or just create a tempermonkey script to auto add it 
 */
(function () {
  "use strict";

  var SEB_ICON_DATA_URL = "data:image/png;base64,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";

  var COLOR_BG      = "#F0F0F0";  // Templates/Colors.xaml: BackgroundBrush
  var COLOR_TEXT    = "#696969";  // Templates/Colors.xaml: SecondaryTextBrush ("DimGray")
  var COLOR_HOVER_BG     = "#ADD8E6"; // LightBlue
  var COLOR_HOVER_BORDER = "#1E90FF"; // DodgerBlue
  var COLOR_PRESS_BORDER = "#87CEEB"; // SkyBlue
  var COLOR_POPUP_BG     = "#D3D3D3"; // LightGray
  var COLOR_POPUP_BORDER = "#808080"; // Gray

  var css = `
    #seb-taskbar {
      position: fixed;
      left: 0; right: 0; bottom: 0;
      height: 40px;
      background: ${COLOR_BG};
      box-shadow: 0 -1px 0 rgba(0,0,0,0.08);
      display: flex;
      align-items: center;
      justify-content: space-between;
      box-sizing: border-box;
      font-family: "Segoe UI", -apple-system, Arial, sans-serif;
      z-index: 2147483000;
      user-select: none;
    }
    #seb-taskbar * { box-sizing: border-box; }

    .seb-left, .seb-right { display: flex; align-items: center; height: 100%; }

    /* Templates/Buttons.xaml: "TaskbarButton" control template */
    .seb-btn {
      position: relative;
      height: 40px;
      padding: 5px;
      display: flex;
      align-items: center;
      justify-content: center;
      flex: 0 0 auto;
      border: 1px solid transparent;
      cursor: pointer;
      background: transparent;
    }
    .seb-btn.icon-only { width: 40px; }
    .seb-btn svg, .seb-btn img { display: block; pointer-events: none; }
    .seb-btn:hover {
      background: ${COLOR_HOVER_BG};
      border-color: ${COLOR_HOVER_BORDER};
    }
    .seb-btn:active, .seb-btn.pressed {
      border-color: ${COLOR_PRESS_BORDER};
      border-width: 2px;
    }
    .seb-btn.active-window {
      border-bottom: 2px solid #1E90FF;
    }
    .seb-clock {
      margin: 0 5px;
      padding: 0 10px;
      text-align: center;
      line-height: 1.2;
      color: ${COLOR_TEXT};
      flex: 0 0 auto;
    }
    .seb-clock .time { display: block; font-weight: 700; font-size: 13px; }
    .seb-clock .date { display: block; font-weight: 400; font-size: 13px; }

    /* SEB popups: Border Background="LightGray" BorderBrush="Gray" BorderThickness="1,1,1,0" */
    .seb-popup {
      position: absolute;
      bottom: 40px;
      background: ${COLOR_POPUP_BG};
      border: 1px solid ${COLOR_POPUP_BORDER};
      border-bottom: none;
      padding: 10px 20px 14px;
      min-width: 220px;
      font-size: 13px;
      color: #111;
      box-shadow: 0 -2px 6px rgba(0,0,0,0.15);
      display: none;
    }
    .seb-popup.open { display: block; }
    .seb-popup.align-right { right: 0; }
    .seb-popup.align-center { left: 50%; transform: translateX(-50%); }
    .seb-popup-close {
      position: absolute;
      top: 6px; right: 8px;
      font-weight: bold;
      color: #777;
      cursor: pointer;
      background: transparent;
      border: none;
      font-size: 13px;
    }
    .seb-popup-close:hover { color: #333; }
    .seb-popup-row { display: flex; align-items: center; gap: 8px; margin-top: 6px; }
    .seb-popup input[type="range"] { width: 150px; }
    .seb-popup .vol-pct { width: 34px; text-align: right; font-weight: 600; }

    /* Quit confirmation dialog */
    #seb-confirm-overlay {
      position: fixed; inset: 0;
      background: rgba(0,0,0,0.25);
      display: none;
      align-items: center;
      justify-content: center;
      z-index: 2147483001;
    }
    #seb-confirm-overlay.open { display: flex; }
    .seb-confirm-box {
      background: #fff;
      border: 1px solid #999;
      border-radius: 2px;
      width: 300px;
      box-shadow: 0 4px 18px rgba(0,0,0,0.3);
      font-size: 13px;
    }
    .seb-confirm-title {
      background: #f2f2f2;
      border-bottom: 1px solid #ddd;
      padding: 8px 12px;
      font-weight: 700;
    }
    .seb-confirm-body { padding: 16px 14px; color: #222; }
    .seb-confirm-buttons {
      display: flex;
      justify-content: flex-end;
      gap: 8px;
      padding: 0 14px 14px;
    }
    .seb-confirm-buttons button {
      padding: 5px 14px;
      border: 1px solid #999;
      background: #f0f0f0;
      cursor: pointer;
      font-size: 13px;
    }
    .seb-confirm-buttons button:hover { background: ${COLOR_HOVER_BG}; border-color: ${COLOR_HOVER_BORDER}; }
    .seb-confirm-buttons button.primary { font-weight: 700; }
  `;
  var styleTag = document.createElement("style");
  styleTag.textContent = css;
  document.head.appendChild(styleTag);

  var bar = document.createElement("div");
  bar.id = "seb-taskbar";

  // --- icons, built from SEB's own XAML path data -------------------------

  function batterySvg(chargePercent) {
    var w = Math.max(0, Math.min(35, 35 * (chargePercent / 100)));
    return (
      '<svg width="35" height="29" viewBox="0 0 40 40" xmlns="http://www.w3.org/2000/svg">' +
        '<g transform="rotate(180,20,20) scale(0.0390625)" fill="none" stroke="#000000" stroke-linecap="round" stroke-linejoin="round">' +
          '<path stroke-width="35" d="M112,300 L951,300 C970.33,300 986,315.67 986,335 L986,689 C986,708.33 970.33,724 951,724 L112,724 C92.67,724 77,708.33 77,689 L77,335 C77,315.67 92.67,300 112,300 Z"/>' +
          '<path stroke-width="1" fill="#000000" d="M25,462.5 L50,462.5 C52.76,462.5 55,464.74 55,467.5 L55,557.5 C55,560.26 52.76,562.5 50,562.5 L25,562.5 C22.24,562.5 20,560.26 20,557.5 L20,467.5 C20,464.74 22.24,462.5 25,462.5 Z"/>' +
        '</g>' +
        '<rect x="2" y="12" width="' + w.toFixed(2) + '" height="16" fill="#008000"/>' +
      '</svg>'
    );
    // Note: no PowerPlug group here — matches PowerPlug.Visibility = Collapsed
    // when status.IsOnline is false (running on battery, not plugged in).
  }

  // Images/ShutDown.xaml — two Bezier arcs + a vertical bar, 1024x1024 space.
  var powerSvg =
    '<svg width="22" height="22" viewBox="0 0 1024 1024" xmlns="http://www.w3.org/2000/svg">' +
      '<g fill="none" stroke="#000000" stroke-width="79" stroke-linecap="round" stroke-linejoin="round">' +
        '<path d="M512,902 C296.61,902 122,727.28 122,511.74 C122,388.11 179.45,277.91 269.09,206.40"/>' +
        '<path d="M512,902 C727.39,902 902,727.28 902,511.74 C902,388.11 844.55,277.91 754.91,206.40"/>' +
        '<path d="M512.56,112 L512.56,494.46"/>' +
      '</g>' +
    '</svg>';

  // Images/Audio_100.xaml / Audio_66.xaml / Audio_33.xaml / Audio_Muted.xaml —
  // exact arc data; only the Black/DarkGray split and the Muted "X" differ.
  function volumeSvg(level, muted) {
    var body = '<path d="M16 42 L28 42 L45 25 L45 75 L28 58 L16 58 Z" fill="#000000"/>';
    if (muted || level <= 0) {
      return (
        '<svg width="26" height="26" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">' + body +
          '<path d="M 60,35 L 90,65" fill="none" stroke="#000000" stroke-width="5" stroke-linecap="round"/>' +
          '<path d="M 60,65 L 90,35" fill="none" stroke="#000000" stroke-width="5" stroke-linecap="round"/>' +
        '</svg>'
      );
    }
    var c1 = "#000000";
    var c2 = level > 33 ? "#000000" : "#A9A9A9";
    var c3 = level > 66 ? "#000000" : "#A9A9A9";
    return (
      '<svg width="26" height="26" viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">' + body +
        '<path d="M 55,35 C 65,45 65,55 55,65" fill="none" stroke="' + c1 + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M 65,25 C 80,35 80,65 65,75" fill="none" stroke="' + c2 + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<path d="M 75,15 C 95,30 95,70 75,85" fill="none" stroke="' + c3 + '" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>' +
      '</svg>'
    );
  }

  // --- state ---------------------------------------------------------------

  var state = {
    battery: 66,     // dummy charge %, running on battery (not plugged in)
    volume: 70,
    muted: false
  };

  // --- markup ---------------------------------------------------------------

  // Note: these top-level controls are <div role="button"> rather than real
  // <button> elements on purpose — several of them need to contain other
  // interactive children (a close "button", a range slider), and HTML does
  // not allow interactive content to nest inside a real <button> (the parser
  // silently closes the outer button early and reflows everything after it
  // into the surrounding layout, which is its own lesson in why "just embed
  // it" requests still need a render check).
  bar.innerHTML =
    '<div class="seb-left">' +
      '<div class="seb-btn icon-only active-window" id="seb-app-real" role="button" tabindex="0" title="Safe Exam Browser (demo)">' +
        '<img src="' + SEB_ICON_DATA_URL + '" width="28" height="28" alt="SEB"/>' +
      '</div>' +
    '</div>' +
    '<div class="seb-right">' +
      '<div class="seb-btn icon-only" id="seb-battery-btn" role="button" tabindex="0" title="Battery">' +
        batterySvg(state.battery) +
        '<div class="seb-popup align-right" id="seb-battery-popup">' +
          '<button type="button" class="seb-popup-close" data-close>&#10005;</button>' +
          '<div id="seb-battery-text"></div>' +
        '</div>' +
      '</div>' +
      '<div class="seb-btn icon-only" id="seb-audio-btn" role="button" tabindex="0" title="Click to mute audio">' +
        '<span id="seb-audio-icon">' + volumeSvg(state.volume, state.muted) + '</span>' +
        '<div class="seb-popup align-right" id="seb-audio-popup">' +
          '<div id="seb-audio-name">Speakers: ' + state.volume + '%</div>' +
          '<div class="seb-popup-row">' +
            '<span id="seb-audio-mute-btn" title="Click to mute audio" style="cursor:pointer;display:flex;">' + volumeSvg(state.volume, state.muted) + '</span>' +
            '<input type="range" id="seb-audio-slider" min="0" max="100" value="' + state.volume + '">' +
            '<span class="vol-pct" id="seb-audio-pct">' + state.volume + '%</span>' +
          '</div>' +
        '</div>' +
      '</div>' +
      '<span class="seb-clock"><span class="time"></span><span class="date"></span></span>' +
      '<div class="seb-btn icon-only" id="seb-quit-btn" role="button" tabindex="0" title="Terminate Session">' + powerSvg + '</div>' +
    '</div>';

  document.body.appendChild(bar);

  // Confirmation dialog (SEB: MessageBox_QuitTitle "Quit?" / MessageBox_Quit
  // "Do you want to quit SEB?") — built in-page rather than window.confirm().
  var confirmOverlay = document.createElement("div");
  confirmOverlay.id = "seb-confirm-overlay";
  confirmOverlay.innerHTML =
    '<div class="seb-confirm-box">' +
      '<div class="seb-confirm-title">Quit?</div>' +
      '<div class="seb-confirm-body" id="seb-confirm-body">Do you want to quit SEB?</div>' +
      '<div class="seb-confirm-buttons">' +
        '<button type="button" id="seb-confirm-no">No</button>' +
        '<button type="button" class="primary" id="seb-confirm-yes">Yes</button>' +
      '</div>' +
    '</div>';
  document.body.appendChild(confirmOverlay);

  // --- behavior --------------------------------------------------------------

  function closeAllPopups() {
    document.querySelectorAll(".seb-popup.open").forEach(function (p) { p.classList.remove("open"); });
  }

  function togglePopup(id) {
    var el = document.getElementById(id);
    var wasOpen = el.classList.contains("open");
    closeAllPopups();
    if (!wasOpen) el.classList.add("open");
  }

  document.addEventListener("click", function (e) {
    if (!e.target.closest(".seb-btn")) closeAllPopups();
  });

  // Keyboard activation for the role="button" divs (Enter / Space).
  bar.addEventListener("keydown", function (e) {
    if (e.key !== "Enter" && e.key !== " ") return;
    var target = e.target.closest('[role="button"]');
    if (!target) return;
    e.preventDefault();
    target.click();
  });

  // Battery: SystemControl_BatteryRemainingCharge = "%%HOURS%%h %%MINUTES%%min remaining (%%CHARGE%%%)"
  function renderBatteryText() {
    var hours = 2, minutes = 14; // dummy remaining-time estimate
    document.getElementById("seb-battery-text").textContent =
      hours + "h " + minutes + "min remaining (" + state.battery + "%)";
  }
  renderBatteryText();

  document.getElementById("seb-battery-btn").addEventListener("click", function (e) {
    if (e.target.closest("[data-close]")) { closeAllPopups(); return; }
    togglePopup("seb-battery-popup");
  });

  // Audio
  function refreshAudioIcons() {
    var icon = volumeSvg(state.volume, state.muted);
    document.getElementById("seb-audio-icon").innerHTML = icon;
    document.getElementById("seb-audio-mute-btn").innerHTML = icon;
    document.getElementById("seb-audio-name").textContent =
      state.muted ? "Speakers: Muted" : "Speakers: " + state.volume + "%";
    document.getElementById("seb-audio-pct").textContent = state.volume + "%";
    document.querySelector("#seb-audio-btn").title = state.muted ? "Click to unmute audio" : "Click to mute audio";
  }

  document.getElementById("seb-audio-btn").addEventListener("click", function (e) {
    if (e.target.id === "seb-audio-mute-btn" || e.target.closest("#seb-audio-mute-btn")) { return; }
    if (e.target.id === "seb-audio-slider") { return; }
    togglePopup("seb-audio-popup");
  });
  document.getElementById("seb-audio-mute-btn").addEventListener("click", function (e) {
    e.stopPropagation();
    state.muted = !state.muted;
    refreshAudioIcons();
  });
  document.getElementById("seb-audio-slider").addEventListener("click", function (e) { e.stopPropagation(); });
  document.getElementById("seb-audio-slider").addEventListener("input", function (e) {
    state.volume = parseInt(e.target.value, 10);
    if (state.volume > 0) state.muted = false;
    refreshAudioIcons();
  });

  // Quit button -> custom confirm dialog (no window.confirm)
  document.getElementById("seb-quit-btn").addEventListener("click", function () {
    document.getElementById("seb-confirm-body").textContent = "Do you want to quit SEB?";
    document.getElementById("seb-confirm-yes").style.display = "";
    document.getElementById("seb-confirm-no").textContent = "No";
    confirmOverlay.classList.add("open");
  });
  document.getElementById("seb-confirm-no").addEventListener("click", function () {
    confirmOverlay.classList.remove("open");
  });
  document.getElementById("seb-confirm-yes").addEventListener("click", function () {
    document.getElementById("seb-confirm-body").textContent = "(Demo) Nothing was quit — this overlay has no real session to end.";
    document.getElementById("seb-confirm-yes").style.display = "none";
    document.getElementById("seb-confirm-no").textContent = "OK";
  });

  // Clock.xaml: DateTime.Now.ToShortTimeString() / ToShortDateString() (locale-dependent);
  // reproduced here as "HH:mm" / "dd-MM-yyyy" to match the look from the screenshot.
  function pad(n) { return n < 10 ? "0" + n : "" + n; }
  function tick() {
    var now = new Date();
    bar.querySelector(".time").textContent = pad(now.getHours()) + ":" + pad(now.getMinutes());
    bar.querySelector(".date").textContent =
      pad(now.getDate()) + "-" + pad(now.getMonth() + 1) + "-" + now.getFullYear();
  }
  tick();
  setInterval(tick, 1000 * 15);
})();
