(() => {
  'use strict';

  function updateClock() {
    const clock = document.querySelector('[data-clock]');
    if (!clock) return;

    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const value = `${hours}:${minutes}`;

    clock.textContent = value;
    clock.setAttribute('datetime', value);
  }

  updateClock();
  setInterval(updateClock, 1000);
})();
