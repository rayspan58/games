(function() {
  function initGameHeader() {
    if (document.querySelector('header.ray-header')) return;

    const header      = document.createElement("header");
    const level       = document.createElement("level");
    const titleEl     = document.createElement("span");
    const backBtn     = document.createElement("a");
    const titleText   = document.createElement("span");
    const rightBox    = document.createElement("div");
    const time        = document.createElement("time");
    const clockBox    = document.createElement("span");
    const headerColor = "#888888";

    header.className = "ray-header";
    header.style.cssText = `
      position: relative;
      display: flex;
      justify-content: space-between;
      align-items: center;
      width: 100%;
      padding: 8px 16px;
      border-bottom: 1px solid #4a4a4a;
      color: ${headerColor} !important;
      font-family: sans-serif;
      font-size: 15px;
      box-sizing: border-box;
      flex-shrink: 0;
    `;

    level.style.cssText = `color: ${headerColor} !important;`;

    titleEl.style.cssText = `
      position: absolute !important;
      left: 50% !important;
      transform: translateX(-50%) !important;
      display: inline-flex !important;
      align-items: center !important;
      gap: 8px !important;
      margin: 0 !important;
      padding: 0 !important;
      font-weight: 500 !important;
      white-space: nowrap !important;
      color: ${headerColor} !important;
    `;

    // Terug-pijl naar het hoofdmenu
    backBtn.href = "index.html";
    backBtn.textContent = "←";
    backBtn.title = "Back to Menu";
    backBtn.style.cssText = `
      color: ${headerColor} !important;
      text-decoration: none;
      font-size: 18px;
      line-height: 1;
      padding: 2px 6px;
      cursor: pointer;
    `;

    titleText.textContent = document.title || "";
    titleEl.append(backBtn, titleText);

    // Dropdown alleen tonen als <body data-has-levels="true"> is ingesteld
    if (document.body.dataset.hasLevels === "true") {
      const select = document.createElement("select");
      const options = [
        { value: "easy", label: "Easy" },
        { value: "medium", label: "Medium" },
        { value: "hard", label: "Hard" }
      ];

      select.style.cssText = `
        background: transparent;
        width: auto;
        border: none;
        color: ${headerColor} !important;
        font-family: inherit;
        font-size: 15px;
        padding: 2px 4px;
        outline: none;
        cursor: pointer;
      `;

      options.forEach((opt) => {
        const optionEl = document.createElement("option");
        optionEl.value = opt.value;
        optionEl.textContent = opt.label;
        optionEl.style.backgroundColor = "#333333";
        optionEl.style.color = "#ffffff";
        select.append(optionEl);
      });

      titleEl.append(select);
    }

    rightBox.style.cssText = `
      display: flex;
      align-items: center;
      gap: 10px;
      color: ${headerColor} !important;
    `;

    time.style.cssText = `color:${headerColor} !important;`;
    clockBox.style.cssText = `display:flex; align-items:center; color:${headerColor} !important;`;

    clockBox.innerHTML = `
      <svg width="32" height="32" viewBox="0 0 18 18" aria-label="Analoge klok">
        <circle cx="9" cy="9" r="8" fill="none" stroke="currentColor" stroke-width="1.2" />
        <line x1="9" y1="2" x2="9" y2="3.3" stroke="currentColor" stroke-width="1" stroke-linecap="round" />
        <line x1="16" y1="9" x2="14.7" y2="9" stroke="currentColor" stroke-width="1" stroke-linecap="round" />
        <line x1="9" y1="16" x2="9" y2="14.7" stroke="currentColor" stroke-width="1" stroke-linecap="round" />
        <line x1="2" y1="9" x2="3.3" y2="9" stroke="currentColor" stroke-width="1" stroke-linecap="round" />
        <line id="hour-hand" x1="9" y1="9" x2="9" y2="5" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" />
        <line id="minute-hand" x1="9" y1="9" x2="9" y2="3.4" stroke="currentColor" stroke-width="1.1" stroke-linecap="round" />
        <circle cx="9" cy="9" r="0.9" fill="currentColor" />
      </svg>
    `;

    rightBox.append(time, clockBox);
    header.append(level, titleEl, rightBox);
    document.body.prepend(header);

    const im = `<div style="display: inline-flex; align-items: center; gap: 8px;">
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.25" stroke-linecap="round" stroke-linejoin="round">
        <path d="M16 1.5 L5 13.5 H12 L8 22.5 L19 10.5 H12 Z"></path>
      </svg>
      <span class="svg" style="margin-left:-5px;"></span>
    </div>`;

    if (typeof navigator.getBattery === "function") {
      navigator.getBattery().then((battery) => {
        function updateLevelInfo() {
          level.innerHTML = im;
          document.querySelector('.svg').innerHTML = `${Math.round(battery.level * 100)}%`;
        }
        updateLevelInfo();
        battery.addEventListener("levelchange", updateLevelInfo);
      }).catch(() => {});
    } else {
      level.innerHTML = im;
      document.querySelector('.svg').innerHTML = 'Level';
    }

    const hourHand   = clockBox.querySelector('#hour-hand');
    const minuteHand = clockBox.querySelector('#minute-hand');

    function updateSmoothClock() {
      const now     = new Date();
      const ms      = now.getMilliseconds();
      const seconds = now.getSeconds() + (ms / 1000);
      const minutes = now.getMinutes() + (seconds / 60);
      const hours   = (now.getHours() % 12) + (minutes / 60);

      hourHand.setAttribute('transform', `rotate(${hours * 30} 9 9)`);
      minuteHand.setAttribute('transform', `rotate(${minutes * 6} 9 9)`);

      requestAnimationFrame(updateSmoothClock);
    }

    requestAnimationFrame(updateSmoothClock);
  }

  if (document.body) {
    initGameHeader();
  } else {
    window.addEventListener('DOMContentLoaded', initGameHeader);
  }
})();