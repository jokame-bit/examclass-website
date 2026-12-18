// ExamClass Webseite: klickbares iPad.
// Jeder Bildschirm ist aus dem echten App-Code nachgebaut (Texte, Aufbau, Farben hell/dunkel).
// Namen, Klassen und Schule sind ausgedacht. Keine externen Skripte, keine Cookies, nichts wird gespeichert.
(function () {
  'use strict';
  var root = document.getElementById('app-demo');
  if (!root) return;
  var shell = root.querySelector('.ipads');
  var ec = root.querySelector('.ec');
  var capEl = root.querySelector('.demo-cap');
  var chipsEl = root.querySelector('.demo-chips');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // ---------- Symbole (angelehnt an die SF Symbols der App) ----------
  var P = {
    back: '<path d="M15 4.5 7.5 12l7.5 7.5"/>',
    fwd: '<path d="m9 4.5 7.5 7.5L9 19.5"/>',
    up: '<path d="m5 15 7-7 7 7"/>',
    down: '<path d="m5 9 7 7 7-7"/>',
    updown: '<path d="m8 9 4-4 4 4M8 15l4 4 4-4"/>',
    plus: '<path d="M12 4.5v15M4.5 12h15"/>',
    key: '<circle cx="8" cy="15" r="4"/><path d="m11 12 8.5-8.5M16.5 6.5l2.5 2.5M14 9l2 2"/>',
    person: '<circle class="f" cx="12" cy="7.5" r="4.2"/><path class="f" d="M3.5 21c0-4.6 3.8-7.6 8.5-7.6s8.5 3 8.5 7.6z"/>',
    cap: '<path class="f" d="M12 3.5 1 9l11 5.5L23 9z"/><path d="M5.5 11.5V16c0 1.6 2.9 3.5 6.5 3.5s6.5-1.9 6.5-3.5v-4.5M21.5 9.5v6"/>',
    gear: '<path d="M12 2.8l1.7 2.4 2.8-.9.6 2.9 2.9.6-.9 2.8 2.4 1.7-2.4 1.7.9 2.8-2.9.6-.6 2.9-2.8-.9L12 21.2l-1.7-2.4-2.8.9-.6-2.9-2.9-.6.9-2.8L2.8 12l2.4-1.7-.9-2.8 2.9-.6.6-2.9 2.8.9z"/><circle cx="12" cy="12" r="3.2"/>',
    gearf: '<path class="f" d="M12 2.8l1.7 2.4 2.8-.9.6 2.9 2.9.6-.9 2.8 2.4 1.7-2.4 1.7.9 2.8-2.9.6-.6 2.9-2.8-.9L12 21.2l-1.7-2.4-2.8.9-.6-2.9-2.9-.6.9-2.8L2.8 12l2.4-1.7-.9-2.8 2.9-.6.6-2.9 2.8.9z"/><circle cx="12" cy="12" r="3" fill="var(--card)" stroke="none"/>',
    book: '<path class="f" d="M6.5 2.5H18a1.5 1.5 0 0 1 1.5 1.5v16a1.5 1.5 0 0 1-1.5 1.5H6.5A2 2 0 0 1 4.5 19.5v-15a2 2 0 0 1 2-2z"/><path d="M8 2.8v18.4" stroke="var(--card)" stroke-width="1.4"/>',
    bookl: '<path d="M6.5 3H18v18H6.5A2 2 0 0 1 4.5 19V5a2 2 0 0 1 2-2zM8.5 3v18"/>',
    pencilo: '<path d="M14.5 3.8 18.2 7.5 8.7 17l-4.5 1 1-4.5z"/><path d="M3.5 21.2h17"/>',
    doc: '<path class="f" d="M6 2h8l5.5 5.5V20a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z"/><path d="M8 12.5h8M8 16h8M8 9h4" stroke="var(--card)" stroke-width="1.5"/>',
    docl: '<path d="M14 2.5H6.5a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h11a2 2 0 0 0 2-2V8zM14 2.5V8h5.5M8.5 13h7M8.5 16.5h7"/>',
    folder: '<path class="f" d="M2.5 6.5a2 2 0 0 1 2-2h4.6l2 2.2h8.4a2 2 0 0 1 2 2v9.8a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2z"/>',
    folderl: '<path d="M2.5 6.5a2 2 0 0 1 2-2h4.6l2 2.2h8.4a2 2 0 0 1 2 2v9.8a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2z"/>',
    lock: '<rect class="f" x="4.5" y="10.5" width="15" height="11" rx="2.5"/><path d="M7.5 10.5V7.5a4.5 4.5 0 0 1 9 0v3" stroke-width="2.2"/>',
    hand: '<path d="M8 13.5V5.2a1.5 1.5 0 0 1 3 0V11m0-7a1.5 1.5 0 0 1 3 0v7m0-5.5a1.5 1.5 0 0 1 3 0v8.2c0 4.3-2.7 7.3-6.8 7.3-3.3 0-5.1-2-6.2-4.6L2.8 12.8a1.5 1.5 0 0 1 2.6-1.5L8 15"/>',
    handf: '<path class="f" d="M8 13.5V5.2a1.5 1.5 0 0 1 3 0V11V4a1.5 1.5 0 0 1 3 0v7V5.5a1.5 1.5 0 0 1 3 0v8.2c0 4.3-2.7 7.3-6.8 7.3-3.3 0-5.1-2-6.2-4.6L2.8 12.8a1.5 1.5 0 0 1 2.6-1.5L8 15z"/>',
    timer: '<circle cx="12" cy="13" r="8.3"/><path d="M12 13 9 9.5M12 2.5v2.2"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5h-3.5"/>',
    trayup: '<path class="f" d="M2.5 13.5h5.2l1.6 2.6h5.4l1.6-2.6h5.2v5.5a2.5 2.5 0 0 1-2.5 2.5H5a2.5 2.5 0 0 1-2.5-2.5z"/><path d="M12 13V3M8 6.8 12 3l4 3.8M5 13.5l1.5-5h2.5M19 13.5l-1.5-5H15"/>',
    nib: '<path d="M6 21 12 3l6 18M8.6 13.2h6.8"/>',
    pen: '<path d="M4 20l1.2-4.8L15.8 4.6a2.1 2.1 0 0 1 3 3L8.2 18.2z"/><path d="m13.8 6.6 3 3"/>',
    pencilline: '<path d="M6 17.5l1-4L16.5 4a1.8 1.8 0 0 1 2.5 2.5L9.5 16zM3.5 21.5h17"/>',
    pencilo2: '<path d="M14.5 3.8 18.2 7.5 8.7 17l-4.5 1 1-4.5z"/><circle cx="17.5" cy="17.5" r="3.5"/>',
    marker: '<path d="M9.5 15.2 6.5 18.5h4.6l1.3-1.3M9.4 15.3l7.4-11 4 2.8-7.4 10.5z"/><path d="M3.5 21.5h17"/>',
    eraser: '<path d="M4.2 14.8 13.3 5.7a2 2 0 0 1 2.8 0l3.2 3.2a2 2 0 0 1 0 2.8l-7.2 7.2H8.2zM9.2 9.8l6 6M8.2 18.9h12.3"/>',
    undo: '<path d="M9 14.5 4 9.5l5-5"/><path d="M4 9.5h10.5a6 6 0 0 1 0 12H11"/>',
    redo: '<path d="m15 14.5 5-5-5-5"/><path d="M20 9.5H9.5a6 6 0 0 0 0 12H13"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7.5"/>',
    checkc: '<circle cx="12" cy="12" r="9"/><path d="m8 12.3 2.8 2.8L16.3 9.5"/>',
    checkcf: '<circle class="f" cx="12" cy="12" r="10"/><path d="m7.5 12.3 3 3 6-6.3" stroke="#fff" stroke-width="2.2"/>',
    docplus: '<path d="M13.5 2.5H6.5a2 2 0 0 0-2 2v15a2 2 0 0 0 2 2h5M13.5 2.5l5.5 5.5v4.5M13.5 2.5V8H19"/><path d="M17.5 15v6.5M14.2 18.2h6.6"/>',
    hourglass: '<path d="M6.5 2.5h11M6.5 21.5h11M7.5 2.5v3c0 3 4.5 4.5 4.5 6.5s-4.5 3.5-4.5 6.5v3M16.5 2.5v3c0 3-4.5 4.5-4.5 6.5s4.5 3.5 4.5 6.5v3"/>',
    eye: '<path d="M1.8 12S5.5 5 12 5s10.2 7 10.2 7-3.7 7-10.2 7S1.8 12 1.8 12z"/><circle cx="12" cy="12" r="3.2"/>',
    eyef: '<path class="f" d="M1.8 12S5.5 5 12 5s10.2 7 10.2 7-3.7 7-10.2 7S1.8 12 1.8 12z"/><circle cx="12" cy="12" r="3.4" fill="var(--card)" stroke="none"/><circle class="f" cx="12" cy="12" r="1.7"/>',
    eyeslash: '<path d="M1.8 12S5.5 5 12 5s10.2 7 10.2 7-3.7 7-10.2 7S1.8 12 1.8 12z"/><circle cx="12" cy="12" r="3.2"/><path d="M3.5 3.5l17 17"/>',
    people: '<circle class="f" cx="12" cy="7" r="3.2"/><circle class="f" cx="5" cy="9" r="2.4"/><circle class="f" cx="19" cy="9" r="2.4"/><path class="f" d="M6.5 20c0-3.6 2.5-6 5.5-6s5.5 2.4 5.5 6zM.8 19c0-2.6 1.7-4.6 4.2-4.6 1 0 1.9.3 2.6.8-1.1 1.1-1.8 2.4-2.1 3.8zM23.2 19c0-2.6-1.7-4.6-4.2-4.6-1 0-1.9.3-2.6.8 1.1 1.1 1.8 2.4 2.1 3.8z"/>',
    peoplel: '<circle cx="12" cy="7.5" r="3"/><circle cx="5" cy="9.5" r="2.2"/><circle cx="19" cy="9.5" r="2.2"/><path d="M6.8 19.5c0-3 2.3-5.3 5.2-5.3s5.2 2.3 5.2 5.3M1 18.5c0-2.3 1.5-4 3.8-4M23 18.5c0-2.3-1.5-4-3.8-4"/>',
    seal: '<path class="f" d="M12 1.8l2.5 1.9 3.1-.3.9 3 2.6 1.8-1 3 1 3-2.6 1.8-.9 3-3.1-.3L12 22.2l-2.5-1.9-3.1.3-.9-3-2.6-1.8 1-3-1-3 2.6-1.8.9-3 3.1.3z"/><path d="m8 12.2 2.8 2.8 5.3-5.6" stroke="#fff" stroke-width="2"/>',
    sealo: '<path d="M12 1.8l2.5 1.9 3.1-.3.9 3 2.6 1.8-1 3 1 3-2.6 1.8-.9 3-3.1-.3L12 22.2l-2.5-1.9-3.1.3-.9-3-2.6-1.8 1-3-1-3 2.6-1.8.9-3 3.1.3z"/><path d="m8.5 12.2 2.5 2.5 4.6-5"/>',
    plane: '<path class="f" d="M21.5 2.5 2.5 10.6l6.7 2.7L21.5 2.5 11 15.2l2.8 6.3z"/>',
    qr: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><path d="M14 14h3v3h-3zM18 18h3v3h-3zM18 14h3M14 18v3"/>',
    play: '<path class="f" d="M7 4.2v15.6a1 1 0 0 0 1.5.9l12.6-7.8a1 1 0 0 0 0-1.8L8.5 3.3A1 1 0 0 0 7 4.2z"/>',
    playc: '<circle class="f" cx="12" cy="12" r="10"/><path d="M10 8v8l6.2-4z" fill="#fff" stroke="none"/>',
    stop: '<rect class="f" x="5" y="5" width="14" height="14" rx="2.5"/>',
    ruler: '<path d="M3.5 3h5.5v18H3.5zM3.5 7h2.8M3.5 11h2.8M3.5 15h2.8M14.5 21V7.5l2.75-4.5L20 7.5V21z"/>',
    list: '<rect x="2.5" y="4" width="19" height="16" rx="2.5"/><path d="M6.5 9h.01M10 9h7.5M6.5 12.5h.01M10 12.5h7.5M6.5 16h.01M10 16h5"/>',
    trayfull: '<path d="M2.5 13.5h5.2l1.6 2.6h5.4l1.6-2.6h5.2v5.5a2.5 2.5 0 0 1-2.5 2.5H5a2.5 2.5 0 0 1-2.5-2.5zM2.5 13.5 5 4.5h14l2.5 9M7.5 8h9M6.5 11h11"/>',
    clip: '<rect x="4.5" y="4" width="15" height="17.5" rx="2.5"/><path d="M9 4V2.5h6V4M8 10h4M8 14h3M14 18.5l1-3 4.3-4.3 2 2L17 17.5z"/>',
    clockplus: '<path d="M20.5 11A8.5 8.5 0 1 0 12 20.5"/><path d="M12 7v5l3 2M18.5 15.5v6M15.5 18.5h6"/>',
    bubble: '<path d="M3.5 4.5h17a1 1 0 0 1 1 1v10.5a1 1 0 0 1-1 1H9.5l-5 4v-4h-1a1 1 0 0 1-1-1V5.5a1 1 0 0 1 1-1zM7 9h10M7 12.5h6.5"/>',
    bubblef: '<path class="f" d="M3.5 4.5h17a1 1 0 0 1 1 1v10.5a1 1 0 0 1-1 1H9.5l-5 4v-4h-1a1 1 0 0 1-1-1V5.5a1 1 0 0 1 1-1z"/><path d="M7 9h10M7 12.5h6.5" stroke="var(--card)"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.8"/>',
    lasso: '<ellipse cx="12" cy="9" rx="8.5" ry="5.5"/><path d="M7.5 13.8c-1 1.6-.5 3.4 1.5 3.6 1.6.2 2.1 1.6 1.2 3.1"/>',
    more: '<circle cx="12" cy="12" r="9.5"/><path d="M7.5 12h.01M12 12h.01M16.5 12h.01" stroke-width="2.6"/>',
    house: '<path d="M3 11.2 12 4l9 7.2M5.5 9.5V20h4.5v-6h4v6h4.5V9.5"/>',
    star: '<path d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z"/>',
    starf: '<path class="f" d="m12 3 2.7 5.6 6.1.8-4.5 4.2 1.1 6.1L12 16.8l-5.4 2.9 1.1-6.1-4.5-4.2 6.1-.8z"/>',
    cal: '<rect x="3" y="4.5" width="18" height="16.5" rx="2.5"/><path d="M3 9.5h18M8 2.5v4M16 2.5v4M7 13h.01M11 13h.01M15 13h.01M7 16.5h.01M11 16.5h.01"/>',
    calplus: '<path d="M21 11V7a2.5 2.5 0 0 0-2.5-2.5h-13A2.5 2.5 0 0 0 3 7v11.5A2.5 2.5 0 0 0 5.5 21H12M3 9.5h18M8 2.5v4M16 2.5v4"/><path d="M18.5 14.5v7M15 18h7"/>',
    sidebar: '<rect x="2.5" y="4" width="19" height="16" rx="3"/><path d="M15 4v16M17.3 8h2M17.3 11h2"/>',
    retall: '<path class="f" d="M12.5 5.5 6 11.2l6.5 5.8v-3.6c4.3 0 7.2 1.3 9.5 4.6-.8-5.3-3.9-8.6-9.5-9.2z"/><path class="f" d="M7.5 5.5 1 11.2 7.5 17v-1.6L3 11.2l4.5-4z"/>',
    ret: '<path class="f" d="M10.5 5 3.5 11.2l7 6.2v-3.9c4.6 0 7.7 1.4 10 5-.8-5.7-4.2-9.3-10-9.9z"/>',
    wifi: '<path d="M2 8.8a14.5 14.5 0 0 1 20 0M5.2 12.3a10 10 0 0 1 13.6 0M8.5 15.7a5.2 5.2 0 0 1 7 0" stroke-width="2.4"/><circle class="f" cx="12" cy="19.2" r="1.7"/>',
    ipad: '<rect x="4" y="2.5" width="16" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>',
    shield: '<path class="f" d="M12 2.5 20 5.6v6.2c0 5-3.4 8.6-8 9.7-4.6-1.1-8-4.7-8-9.7V5.6z"/><path d="m8.3 12 2.6 2.6 5-5.2" stroke="#fff" stroke-width="2"/>',
    personplus: '<circle cx="9.5" cy="8" r="4"/><path d="M2.5 20.5c0-4 3.1-6.6 7-6.6 1.7 0 3.2.5 4.4 1.3M18.5 12.5v7M15 16h7"/>',
    search: '<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5.5 5.5"/>',
    trash: '<path d="M3.5 6h17M9 6V3.5h6V6M5.5 6l1.2 14a1.5 1.5 0 0 0 1.5 1.5h7.6a1.5 1.5 0 0 0 1.5-1.5L18.5 6M10 10.5v7M14 10.5v7"/>',
    pagep: '<rect x="5" y="2.5" width="14" height="19" rx="2.5"/><path d="M12 8.5v7M8.5 12h7"/>',
    tray: '<path d="M2.5 13.5h5.2l1.6 2.6h5.4l1.6-2.6h5.2M2.5 13.5 5 4.5h14l2.5 9v5.5a2.5 2.5 0 0 1-2.5 2.5H5a2.5 2.5 0 0 1-2.5-2.5z"/>',
    trayin: '<path d="M2.5 13.5h5.2l1.6 2.6h5.4l1.6-2.6h5.2v5.5a2.5 2.5 0 0 1-2.5 2.5H5a2.5 2.5 0 0 1-2.5-2.5zM12 3v9M8 8.5l4 3.8 4-3.8"/>',
    folderplus: '<path d="M2.5 6.5a2 2 0 0 1 2-2h4.6l2 2.2h8.4a2 2 0 0 1 2 2v9.8a2 2 0 0 1-2 2h-15a2 2 0 0 1-2-2zM12 10.5v6M9 13.5h6"/>',
    radio: '<circle class="f" cx="12" cy="12" r="2.2"/><path d="M8 8a5.7 5.7 0 0 0 0 8M16 8a5.7 5.7 0 0 1 0 8M5 5a10 10 0 0 0 0 14M19 5a10 10 0 0 1 0 14"/>',
    penslash: '<path d="M4 20l1.2-4.8L15.8 4.6a2.1 2.1 0 0 1 3 3L8.2 18.2zM3 3l18 18"/>',
    qmark: '<path d="M4.5 4.5h15a1 1 0 0 1 1 1V16a1 1 0 0 1-1 1h-9.5l-5 4v-4h-.5a1 1 0 0 1-1-1V5.5a1 1 0 0 1 1-1z"/><path d="M10 9a2.2 2.2 0 1 1 3 2.1c-.7.3-1 .8-1 1.4M12 14.7h.01"/>',
    xm: '<path d="m6 6 12 12M18 6 6 18"/>',
    info: '<circle class="f" cx="12" cy="12" r="10"/><path d="M12 11v6M12 7.3h.01" stroke="#fff" stroke-width="2.2"/>',
    shieldx: '<path class="f" d="M12 2.5 20 5.6v6.2c0 5-3.4 8.6-8 9.7-4.6-1.1-8-4.7-8-9.7V5.6z"/><path d="M12 7.5v5.5M12 16.2h.01" stroke="#fff" stroke-width="2.2"/>',
    textf: '<path d="M4 19 9 5l5 14M5.8 14.5h6.4M15 12.5c.5-1.6 4.5-2 4.5 1V19m0-3.3c-2.8-.6-5 0-5 1.8 0 1.6 2.8 2 5-.5"/>',
    shapes: '<rect x="3" y="10" width="11" height="11" rx="1.5"/><circle cx="16" cy="8" r="5.5"/>',
    note: '<path d="M4.5 3.5h15v11l-6 6h-9zM13.5 20.5v-6h6M8 8h8M8 11.5h5"/>',
    photo: '<rect x="2.5" y="4.5" width="19" height="15" rx="2.5"/><circle cx="8" cy="9.5" r="1.8"/><path d="m3 17 5.5-5 4 3.5 3-2.5 5.5 4.5"/>',
    smile: '<circle cx="12" cy="12" r="9.5"/><path d="M8 14.5c2.2 2.4 5.8 2.4 8 0M9 9.5h.01M15 9.5h.01" stroke-width="2.2"/>',
    triangle: '<path d="M3.5 20.5V5l16 15.5z"/><path d="M6.5 13.5l4 4"/>',
    compass: '<circle cx="12" cy="4.5" r="1.8"/><path d="M11 6.2 5.5 21M13 6.2 18.5 21M7.2 16.5c3 1.2 6.6 1.2 9.6 0"/>',
    loupe: '<circle cx="10.5" cy="10.5" r="7"/><path d="m16 16 5.5 5.5M10.5 7.5v6M7.5 10.5h6"/>',
    share: '<path d="M12 15V3M8 6.8 12 3l4 3.8M8 9.5H6a1.5 1.5 0 0 0-1.5 1.5v9A1.5 1.5 0 0 0 6 21.5h12a1.5 1.5 0 0 0 1.5-1.5v-9A1.5 1.5 0 0 0 18 9.5h-2"/>',
    copy: '<rect x="8" y="8" width="13" height="13" rx="2.5"/><path d="M16 8V5.5A2.5 2.5 0 0 0 13.5 3h-8A2.5 2.5 0 0 0 3 5.5v8A2.5 2.5 0 0 0 5.5 16H8"/>',
    pencil: '<path d="M4 20l1.2-4.8L15.8 4.6a2.1 2.1 0 0 1 3 3L8.2 18.2z"/>',
    bell: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.8 2H4.2zM10 21h4"/>'
  };
  function I(name, cls) {
    return '<svg class="i' + (cls ? ' ' + cls : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (P[name] || '') + '</svg>';
  }

  // ---------- Daten (ausgedacht) ----------
  var SCHOOL = 'Gymnasium Musterstadt';
  var CLASSROOM = 'Mathe 9b';
  var NAMES = ['Ben Albrecht', 'Marie Bauer', 'Karl Becker', 'Clara Busch', 'Emil Dietrich', 'Hanna Engel', 'Jonas Fischer',
    'Lina Graf', 'Mats Hoffmann', 'Nele Jansen', 'Paul Krüger', 'Sofia Lange', 'Tim Meyer', 'Zoe Neumann', 'Leon Otto',
    'Mia Peters', 'Noah Richter', 'Finn Schröder', 'Emma Schulz', 'Lea Vogel', 'Luis Wagner', 'Amelie Weber', 'Ole Winter',
    'Ida Zimmermann', 'Jakob Arnold', 'Greta Sommer'];
  NAMES.sort(function (a, b) { return a.split(' ')[1].localeCompare(b.split(' ')[1], 'de'); });
  var STUDENTS = NAMES.map(function (n, i) { return { name: n, code: '9b-' + (i < 9 ? '0' : '') + (i + 1) }; });
  function stu(name) { for (var i = 0; i < STUDENTS.length; i++) if (STUDENTS[i].name === name) return STUDENTS[i]; return { name: name, code: '' }; }
  var INK = { blue: '#123dae', black: '#141414', red: '#cc1717', green: '#0a8033', graphite: '#545454' };

  // ---------- Zustand ----------
  var S = {
    role: 's', theme: 'light', stack: ['s-exam'], phase: 'running',
    consent: false, question: false, studentQuestionOpen: true, extended: 0,
    tool: 'fountainPen', color: 'blue', examPage: 0, examPages: 2, showHint: true,
    lessonTool: 'pen', penColor: '#e02020', penWidth: 2, penKind: 'Kugelschreiber', homework: false, favorite: true,
    loginRole: 'student', toggles: { fountainPen: true, ballpoint: false, pencil: true, fineliner: false, highlighter: false, blue: true, black: true, red: false, green: false },
    duration: 45, eraser: 'Nur für Bleistift', paper: 'Kariert',
    corrFinished: false, showCorrection: true, shared: 0, watchEnded: false, adminTab: 'teacher',
    work: 12, proto: 3, keep: {}, ink: {}, dlg: null, pop: null
  };
  var T0 = Date.now();
  // Echte Uhrzeit und echtes Datum: Die Klassenarbeit der Demo läuft immer "jetzt" (noch 38:12 beim Laden),
  // alle anderen Daten der Geschichte liegen gleich weit davor oder danach wie im Original (16.12.2026, 10:41).
  var D0 = new Date(T0);
  var MON_S = ['Jan.', 'Feb.', 'März', 'Apr.', 'Mai', 'Juni', 'Juli', 'Aug.', 'Sept.', 'Okt.', 'Nov.', 'Dez.'];
  var MON_L = ['Januar', 'Februar', 'März', 'April', 'Mai', 'Juni', 'Juli', 'August', 'September', 'Oktober', 'November', 'Dezember'];
  var WD = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
  function dayOff(n) { return new Date(D0.getFullYear(), D0.getMonth(), D0.getDate() + n); }
  function dS(n) { var d = dayOff(n); return d.getDate() + '. ' + MON_S[d.getMonth()] + ' ' + d.getFullYear(); }
  function dL(n) { var d = dayOff(n); return d.getDate() + '. ' + MON_L[d.getMonth()] + ' ' + d.getFullYear(); }
  function daysTo(y, mo, d) { return Math.max(0, Math.round((new Date(y, mo - 1, d) - dayOff(0)) / 864e5)); }
  var NOW0 = D0.getHours() * 3600 + D0.getMinutes() * 60 + D0.getSeconds();
  var END_SECONDS = NOW0 + 38 * 60 + 12; // noch 38:12 wie bisher
  var START = END_SECONDS - 45 * 60;      // Beginn der 45-Minuten-Arbeit
  function nowSec() { return NOW0 + Math.floor((Date.now() - T0) / 1000); }
  function hhmm(sec) { sec = ((sec % 86400) + 86400) % 86400; var h = Math.floor(sec / 3600), m = Math.floor(sec / 60) % 60; return h + ':' + (m < 10 ? '0' : '') + m; }
  function sbDate() { var d = new Date(); return WD[d.getDay()] + ' ' + d.getDate() + '. ' + MON_S[d.getMonth()]; }
  function hm2(sec) { var t = hhmm(sec); return t.length < 5 ? '0' + t : t; }
  function remaining() { return Math.max(0, END_SECONDS + S.extended * 60 - nowSec()); }
  function remText() { var r = remaining(), m = Math.floor(r / 60), s = r % 60; return 'noch ' + m + ':' + (s < 10 ? '0' : '') + s; }

  // ---------- Bausteine ----------
  function sec(header, rows, footer, cls) {
    return '<div class="sec' + (cls ? ' ' + cls : '') + '">' + (header ? '<div class="sec-h">' + header + '</div>' : '') +
      (rows && rows.length ? '<div class="ecard">' + rows.join('') + '</div>' : '') + (footer ? '<div class="sec-f">' + footer + '</div>' : '') + '</div>';
  }
  function attrs(o) {
    o = o || {};
    return (o.go ? ' data-go="' + o.go + '"' : '') + (o.act ? ' data-act="' + o.act + '"' : '') + (o.arg != null ? ' data-arg="' + o.arg + '"' : '');
  }
  function row(inner, o) {
    o = o || {};
    return '<div class="row' + (o.cls ? ' ' + o.cls : '') + '"' + attrs(o) + '>' + inner + (o.chev ? I('fwd', 'chev') : '') + '</div>';
  }
  function lc(label, value, o) { return row('<span class="grow">' + label + '</span><span class="s2">' + value + '</span>', o); }
  function bdg(text, c, large) { return '<span class="bdg' + (large ? ' l' : '') + '" style="--c:var(--' + c + ')">' + text + '</span>'; }
  function tile(title, sub, icon, badge, badgeColor, hi, o) {
    return '<div class="tile' + (hi ? ' hi' : '') + '"' + attrs(o) + '><div class="tic">' + I(icon) + '</div><div class="tt">' + title + '</div>' +
      (sub ? '<div class="ts">' + sub + '</div>' : '') + (badge ? bdg(badge, badgeColor || 'acc', true) : '') + '</div>';
  }
  function tg(on, act, arg) { return '<span class="tg' + (on ? ' on' : '') + '"' + attrs({ act: act, arg: arg }) + '></span>'; }
  function nav(o) {
    o = o || {};
    var lead = (o.back ? '<span class="gb" data-act="back" aria-label="Zurück">' + I('back') + '</span>' : '') + (o.lead || '');
    return '<div class="nb">' + lead + '<span class="sp"></span>' + (o.title ? '<span class="t">' + o.title + '</span>' : '') + (o.trail || '') + '</div>';
  }
  function homeNav(name, role, icon) {
    return nav({
      lead: '<span class="gc lab">' + I(icon) + ' ' + name + ' · ' + role + '</span>',
      trail: '<span class="gb acc" data-act="toast" data-arg="Passwort ändern" aria-label="Passwort ändern">' + I('key') + '</span><span class="gc red" data-act="signout">Abmelden</span>'
    });
  }
  function msg(icon, title, text) {
    return '<div class="msg"><span class="big">' + I(icon) + '</span><div class="t2">' + title + '</div><div class="s2">' + text + '</div></div>';
  }

  // ---------- Aufgabenblatt (wie das PDF im Hero-Bild) ----------
  var SHEET2 = {
    title: 'Mathematik  -  Klassenarbeit Nr. 2',
    sub: 'Klasse 9b  ·  Dauer 45 Minuten  ·  Hilfsmittel: Geodreieck',
    tasks: [
      { y: 118, h: 'Aufgabe 1  (3 Punkte)', q: 'Löse die Gleichung:   3x + 4 = 19' },
      { y: 330, h: 'Aufgabe 2  (3 Punkte)', q: 'Ein Rechteck ist 7 cm lang und 4 cm breit. Berechne die Fläche.' },
      { y: 560, h: 'Aufgabe 3  (4 Punkte)', q: 'Löse die Gleichungen:   a) 2x − 6 = 10      b) 5 · (x + 1) = 30' }
    ]
  };
  var SHEET1 = {
    title: 'Mathematik  -  Klassenarbeit Nr. 1',
    sub: 'Klasse 9b  ·  Dauer 45 Minuten  ·  Prozentrechnung',
    tasks: [
      { y: 118, h: 'Aufgabe 1  (4 Punkte)', q: 'Löse die Gleichung:   4x − 7 = 13' },
      { y: 330, h: 'Aufgabe 2  (4 Punkte)', q: 'Berechne 15 % von 240 €.' },
      { y: 560, h: 'Aufgabe 3  (4 Punkte)', q: 'Ein Fahrrad kostet 480 €. Es wird um 25 % billiger. Was kostet es jetzt?' }
    ]
  };
  function hw(x, y, text, color, size) {
    return '<div class="hand" style="position:absolute;left:' + x + 'px;top:' + y + 'px;color:' + (color || INK.blue) + ';font-size:' + (size || 19) + 'px;white-space:nowrap">' + text + '</div>';
  }
  function sheet(def, layers) {
    var h = '<div class="paper pdf" style="position:absolute;left:0;top:0;width:595px;height:842px">' +
      '<div style="position:absolute;left:60px;top:52px;font-size:19px;font-weight:700">' + def.title + '</div>' +
      '<div style="position:absolute;left:60px;top:80px;font-size:11.5px">' + def.sub + '</div>' +
      '<div style="position:absolute;left:60px;right:60px;top:102px;border-top:1px solid #999"></div>';
    def.tasks.forEach(function (t) {
      h += '<div style="position:absolute;left:60px;top:' + t.y + 'px;font-size:13.5px;font-weight:700">' + t.h + '</div>' +
        '<div style="position:absolute;left:60px;top:' + (t.y + 19) + 'px;font-size:12.5px">' + t.q + '</div>';
    });
    return h + (layers || '') + '</div>';
  }
  function ans2(level) {
    var b = INK.blue, s = '';
    if (level >= 1) s += hw(80, 160, '3x + 4 = 19', b) + hw(230, 160, '| − 4', b, 16) + hw(80, 192, '3x = 15', b) + hw(230, 192, '| : 3', b, 16);
    if (level >= 2) s += hw(80, 226, 'x = 5', b) + '<svg style="position:absolute;left:76px;top:252px" width="70" height="8"><path d="M2 3c20-2 45-2 64 1M4 7c18-2 42-2 60 0" stroke="' + b + '" stroke-width="1.5" fill="none"/></svg>';
    if (level >= 3) s += '<svg style="position:absolute;left:80px;top:372px" width="200" height="110"><path d="M20 20h140v70H20z" stroke="' + b + '" stroke-width="2" fill="none"/></svg>' +
      hw(150, 368, '7 cm', b, 15) + hw(244, 410, '4 cm', b, 15) + hw(300, 400, 'A = 7 · 4', b);
    if (level >= 4) s += hw(400, 400, '= 28 cm²', b);
    if (level >= 5) s += hw(80, 600, 'a) 2x − 6 = 10', b) + hw(80, 632, '2x = 16', b) + hw(80, 664, 'x = 8', b);
    if (level >= 6) s += hw(320, 600, 'b) 5 · (x + 1) = 30', b) + hw(330, 632, 'x + 1 = 6', b) + hw(330, 664, 'x = 5', b);
    return s;
  }
  function redMarks() {
    var r = '#ff3b30';
    return '<svg style="position:absolute;left:0;top:0" width="595" height="842" fill="none" stroke="' + r + '" stroke-width="2.4" stroke-linecap="round">' +
      '<path d="M150 236l8 9 18-22"/><path d="M480 410l8 9 18-22"/><path d="M190 674l8 9 18-22"/><path d="M420 674l8 9 18-22"/></svg>' +
      hw(530, 220, '3/3', r, 17) + hw(530, 400, '3/3', r, 17) + hw(500, 700, '3,5/4', r, 17) + hw(300, 760, 'Sauber gerechnet!', r, 17);
  }
  function returnedLayers(showRed) {
    var b = INK.blue, r = '#ff3b30', g = '#1e9e45', s = '';
    s += hw(80, 160, '4x − 7 = 13', b) + hw(80, 192, '4x = 20', b) + hw(80, 224, 'x = 5', b);
    s += hw(80, 372, '15 % = 0,15', b) + hw(80, 404, '0,15 · 240 = 32 €', b);
    s += hw(80, 600, '480 · 0,75 = 360 €', b) + hw(80, 632, 'Es kostet jetzt 360 €.', b);
    if (showRed) {
      s += '<svg style="position:absolute;left:0;top:0" width="595" height="842" fill="none" stroke="' + r + '" stroke-width="2.4" stroke-linecap="round">' +
        '<path d="M150 230l8 9 18-22"/><path d="M190 410c20-3 40-3 56 0"/><path d="M300 640l8 9 18-22"/></svg>' +
        hw(530, 214, '4/4', r, 17) + hw(530, 404, '2/4', r, 17) + hw(530, 630, '4/4', r, 17) + hw(258, 400, 'f', r, 22) + hw(80, 440, 'Ansatz richtig, verrechnet.', r, 16);
    }
    s += hw(300, 372, 'Berichtigung:', g, 17) + hw(300, 404, '0,15 · 240 = 36 €', g) +
      '<svg style="position:absolute;left:298px;top:432px" width="150" height="8"><path d="M2 3c40-2 90-2 140 1" stroke="' + g + '" stroke-width="1.6" fill="none"/></svg>';
    return s;
  }
  // Blatt in einer Breite darstellen (PDF-Seiten sind 595 x 842)
  function scaled(inner, w) {
    var k = w / 595;
    return '<div style="position:relative;width:' + w + 'px;height:' + Math.round(842 * k) + 'px;overflow:hidden">' +
      '<div style="position:absolute;left:0;top:0;width:595px;height:842px;transform-origin:0 0;transform:scale(' + k + ')">' + inner + '</div></div>';
  }

  // ---------- Bildschirme ----------
  var SCR = {};

  // ===== SCHÜLER =====
  SCR['s-login'] = {
    role: 's', chip: 'Anmelden', root: true,
    cap: '<b>Anmelden.</b> Nach dem einmaligen Scan des Schul-QR-Codes wählt jeder seine Rolle und gibt den Schul-Code ein.',
    render: function () {
      var roles = [['teacher', 'Ich bin Lehrer', 'person'], ['student', 'Ich bin Schüler', 'cap'], ['admin', 'Ich bin Schul-Admin', 'gearf']];
      return nav({}) + '<div class="body"><div class="login">' +
        '<div style="text-align:center"><div style="font-size:48px;font-weight:700;font-family:ui-rounded,-apple-system,sans-serif">ExamClass</div><div class="t2 s2" style="margin-top:8px">Wer bist du?</div></div>' +
        '<div style="display:flex;flex-direction:column;gap:16px">' + roles.map(function (r) {
          var on = S.loginRole === r[0];
          return '<div class="role' + (on ? ' on' : '') + '" data-act="loginRole" data-arg="' + r[0] + '">' + I(r[2]) + r[1] + (on ? '<span class="ck">' + I('checkcf') + '</span>' : '') + '</div>';
        }).join('') + '</div>' +
        '<div><div class="h" style="margin-bottom:8px">Schul-Code eingeben</div><div class="field mono">MUSTER-2026</div><div class="fn s2" style="margin-top:8px">Den Schul-Code bekommst du von deiner Schule.</div></div>' +
        '<span class="bp lg wide" data-act="login" style="min-height:60px">Weiter</span>' +
        '<div style="text-align:center" class="acc" data-act="toast" data-arg="Schule neu einrichten">' + I('qr') + ' Schule neu einrichten (QR-Code)</div>' +
        '</div></div>';
    }
  };

  SCR['s-home'] = {
    role: 's', chip: 'Startseite', root: true,
    cap: '<b>Startseite der Schüler.</b> Nur die eigenen Klassen als große Kacheln. Läuft eine Klassenarbeit, ist die Kachel orange markiert.',
    render: function () {
      var run = S.phase === 'running';
      return homeNav('Hanna Engel', 'Schüler', 'cap') + '<div class="body"><div class="lt">' + SCHOOL + '</div><div class="pad">' +
        '<div class="hd"><span class="t3">Meine Klassen</span><span class="bp" data-act="toast" data-arg="Klasse beitreten: Klassen-Code und Klassen-Passwort der Lehrkraft eingeben">' + I('plus') + ' Klasse beitreten</span></div>' +
        '<div class="tiles">' +
        tile(CLASSROOM, 'Thomas Brandt', 'book', run ? 'Klassenarbeit läuft' : '1 Klassenarbeit angekündigt', run ? 'org' : 'acc', run, { go: 's-class' }) +
        tile('Deutsch 9b', 'Sabine Keller', 'book', '1 neu zurückgegeben', 'acc', false, { act: 'toast', arg: 'In dieser Vorschau ist Mathe 9b ausgefüllt.' }) +
        tile('Englisch 9b', 'Mehmet Yilmaz', 'book', null, null, false, { act: 'toast', arg: 'In dieser Vorschau ist Mathe 9b ausgefüllt.' }) +
        tile('Biologie 9b', 'Anna Novak', 'book', null, null, false, { act: 'toast', arg: 'In dieser Vorschau ist Mathe 9b ausgefüllt.' }) +
        '</div></div></div>';
    }
  };

  SCR['s-class'] = {
    role: 's', chip: 'Klasse', parent: 's-home',
    cap: '<b>Eine Klasse.</b> Drei Kacheln: Unterrichts-Mappe zum Mitschreiben, Arbeiten (Klassenarbeiten) und Meine Arbeiten.',
    render: function () {
      var run = S.phase === 'running';
      return nav({ back: true }) + '<div class="body"><div class="lt">' + CLASSROOM + '</div><div class="pad">' +
        '<div class="t3 s2" style="margin-bottom:20px">Thomas Brandt</div><div class="tiles">' +
        tile('Unterrichts-Mappe', 'Mitschreiben im Unterricht', 'pencilo', '1 Hausaufgabe', 'acc', false, { go: 's-lesson' }) +
        tile('Arbeiten', 'Klassenarbeiten schreiben und zurückbekommen', 'doc', run ? 'Klassenarbeit läuft' : '1 zurückgegeben', run ? 'org' : 'acc', run, { go: 's-work' }) +
        tile('Meine Arbeiten', '3 Einträge', 'folder', null, null, false, { go: 's-mywork' }) +
        '</div><p class="callout s2" style="margin:20px 0 0">Deine Arbeiten und Hefte liegen nur auf diesem iPad und gehen auch zu Hause ohne Internet. Deine Lehrkraft sieht sie nicht – außer du gibst eine Berichtigung ab.</p></div></div>';
    }
  };

  SCR['s-work'] = {
    role: 's', chip: 'Arbeiten', parent: 's-class',
    cap: '<b>Arbeiten.</b> Angekündigte und laufende Klassenarbeiten der Klasse. Darunter landen korrigierte Arbeiten, sobald die Lehrkraft sie zurückgibt.',
    render: function () {
      var run = S.phase === 'running';
      var examRow = row('<span class="ico">' + I('doc') + '</span><div class="grow"><div class="t3 h">Mathematik</div><div class="s2">' + dS(0) + ', ' + hm2(START) + ' · 45 Min.</div></div>' + (run ? bdg('Läuft', 'acc') : ''), { chev: true, go: run ? 's-exam' : 's-wait', act: run ? 'enterExam' : null });
      var ret = row('<span class="ico">' + I('doc') + '</span><div class="grow"><div><span class="h">Mathematik</span> <span class="new">Neu</span></div><div class="callout s2">' + CLASSROOM + ' · ' + dS(-42) + '</div></div><div style="text-align:right"><div class="t3 h">2</div><div class="cap s2">10 / 12</div></div>' + I('fwd', 'chev') +
        '<span class="bb" data-act="toast" data-arg="In Meine Arbeiten abgelegt">' + I('folderplus') + ' In Meine Arbeiten ablegen</span>', { go: 's-returned' });
      return nav({ back: true }) + '<div class="body"><div class="lt">Arbeiten</div>' +
        sec('Klassenarbeiten', [examRow]) +
        sec('Zurückgegeben', [ret], 'Zuletzt beim Schul-Server nachgesehen: ' + hhmm(nowSec())) + '</div>';
    }
  };

  SCR['s-wait'] = {
    role: 's', chip: 'Warteraum', parent: 's-work', phase: 'waiting',
    cap: '<b>Warteraum.</b> Ab hier ist das iPad im Apple-Prüfmodus gesperrt. Das Aufgabenblatt kommt erst, wenn die Lehrkraft startet.',
    capAction: ['startExam', 'Lehrkraft startet die Arbeit ▸'],
    render: function () {
      var consent = S.consent
        ? row('<span class="grn h" style="margin:0 auto;display:flex;gap:8px;align-items:center;min-height:44px">' + I('checkcf') + ' Verstanden</span>')
        : row('<span class="bp wide" style="min-height:44px;font-size:20px;font-weight:600" data-act="consent">Verstanden</span>');
      return nav({ back: true, title: 'Mathematik' }) + '<div class="body" style="padding-top:8px">' +
        sec(null, [row(msg('hourglass', 'Warte auf den Start', 'Deine Lehrkraft startet die Arbeit gleich. Bleib in diesem Fenster.'))]) +
        sec('Bitte lesen', [
          row('<span class="t3 h" style="display:flex;gap:10px;align-items:center"><span class="acc">' + I('eye') + '</span>Deine Lehrkraft kann deine Seiten während der Arbeit ansehen.</span>'),
          row('<span class="callout s2">Sie sieht, was du schreibst, solange die Arbeit läuft. Es wird nichts aufgenommen.</span>'),
          consent], S.consent ? null : 'Ohne „Verstanden“ kannst du die Arbeit nicht schreiben.') +
        sec('Modus Klassenarbeit', [
          row('<span class="grn" style="display:flex;gap:10px;align-items:center">' + I('lock') + ' Apple-Prüfmodus</span>'),
          row('<span class="callout">Verlässt du ExamClass während der Arbeit (auch iPad sperren oder App schließen), wird deine Arbeit gesperrt, bis deine Lehrkraft dich wieder reinlässt.</span>')],
          'Ab dem Start zeigt ExamClass nur noch die Arbeit. Mit Uhrzeit protokolliert werden: Screenshots, Bildschirm-Aufnahme oder Spiegelung, geteilter Bildschirm, App verlassen, Sperre aus, Verbindungsabbrüche und die Abgabe. Nur deine Lehrkraft sieht das Protokoll. Auf Screenshots ist die Arbeit schwarz.') +
        sec('Klassenarbeit', [lc('Fach', 'Mathematik'), lc('Klasse', CLASSROOM), lc('Termin', WD[D0.getDay()] + ', ' + dL(0) + ' um ' + hm2(START)), lc('Dauer', '45 Minuten')]) +
        sec('Erlaubtes Material', [lc('Stifte', 'Füller, Bleistift'), lc('Farben', 'Blau, Schwarz'), lc('Radierer', 'Nur für Bleistift'), lc('Blatt', 'Kariert'), lc('Taschenrechner', 'Nicht erlaubt')]) +
        '</div>';
    }
  };

  SCR['s-started'] = {
    role: 's', parent: 's-work', hidden: true,
    cap: '<b>Die Arbeit hat begonnen.</b> Ohne „Verstanden“ kommt niemand ins Aufgabenblatt.',
    render: function () {
      return nav({ title: 'Mathematik' }) + '<div class="body" style="padding-top:8px">' +
        sec(null, [row(msg('eye', 'Die Arbeit hat begonnen', 'Bitte lies den Hinweis und tippe auf „Verstanden“.'))]) +
        sec('Bitte lesen', [
          row('<span class="t3 h" style="display:flex;gap:10px;align-items:center"><span class="acc">' + I('eye') + '</span>Deine Lehrkraft kann deine Seiten während der Arbeit ansehen.</span>'),
          row('<span class="callout s2">Sie sieht, was du schreibst, solange die Arbeit läuft. Es wird nichts aufgenommen.</span>'),
          row('<span class="bp wide" style="min-height:44px;font-size:20px;font-weight:600" data-act="consentStart">Verstanden</span>')],
          'Ohne „Verstanden“ kannst du die Arbeit nicht schreiben.') + '</div>';
    }
  };

  var PENS = { fountainPen: ['Füller', 'nib'], ballpoint: ['Kugelschreiber', 'pen'], pencil: ['Bleistift', 'pencilo2'], fineliner: ['Fineliner', 'pencilline'], highlighter: ['Textmarker', 'marker'] };
  SCR['s-exam'] = {
    role: 's', chip: 'Klassenarbeit schreiben', parent: 's-work', phase: 'running', noBack: true,
    cap: '<b>Arbeitsmodus: Klassenarbeit schreiben.</b> Nur die erlaubten Stifte und Farben. Mit Maus oder Stift kannst du hier aufs Blatt schreiben.',
    render: function () {
      var allowed = ['fountainPen', 'pencil'];
      var tools = allowed.map(function (p) {
        var on = S.tool === p;
        return '<span class="tb' + (on ? ' on' : '') + '" data-act="tool" data-arg="' + p + '" title="' + PENS[p][0] + '">' + I(PENS[p][1]) + (on ? ' ' + PENS[p][0] : '') + '</span>';
      }).join('') + '<span class="tb' + (S.tool === 'eraser' ? ' on' : '') + '" data-act="tool" data-arg="eraser" title="Radierer (nur Bleistift)">' + I('eraser') + (S.tool === 'eraser' ? ' Radierer (nur Bleistift)' : '') + '</span>';
      var colorMatters = S.tool === 'fountainPen';
      var colors = ['blue', 'black'].map(function (c) {
        return '<span class="dot' + (S.color === c ? ' on' : '') + (colorMatters ? '' : ' dim') + '" data-act="color" data-arg="' + c + '" title="' + (c === 'blue' ? 'Blau' : 'Schwarz') + '"><i style="background:' + INK[c] + '"></i></span>';
      }).join('');
      var q = S.question;
      var head = '<div class="nb">' +
        '<span class="gc' + (q ? ' org' : '') + '" data-act="question">' + I(q ? 'handf' : 'hand') + ' ' + (q ? 'Frage zurücknehmen' : 'Ich habe eine Frage') + '</span><span class="sp"></span>' +
        '<span class="t" style="display:flex;align-items:center;gap:6px"><b>Mathematik</b> <span class="s2">·</span> ' + I('clock') + ' <b data-timer>' + remText() + '</b> <span class="s2" data-end>· Ende ' + hhmm(END_SECONDS + S.extended * 60) + '</span></span>' +
        '<span class="gc" data-act="toast" data-arg="Mein Timer: eigener Timer nur auf diesem iPad">' + I('timer') + ' Mein Timer</span><span class="gc pro" data-act="submitAsk">' + I('trayup') + ' Abgeben</span></div>';
      var pageNo = S.examPage, isPaper = pageNo > 0;
      var paperW = 1180;
      var page = isPaper
        ? '<div class="paper kar" style="width:' + paperW + 'px;height:' + Math.round(paperW * 842 / 595) + 'px;position:relative" data-ink="exam-p' + pageNo + '"></div>'
        : '<div style="position:relative" data-ink="exam-p0">' + scaled(sheet(SHEET2, ans2(3)), paperW) + '</div>';
      var hint = S.showHint ? '<div class="bubble" data-act="hideHint">' + '<span class="acc">' + I('pencilo') + '</span>Schreib mit Stift oder Finger. Mit zwei Fingern blätterst und zoomst du. <span class="s2" style="font-size:12px">' + I('xm') + '</span></div>' : '';
      return head +
        '<div class="bar tl"><div style="display:flex;align-items:center;gap:6px;flex:1">' + tools + '<span class="vd"></span>' + colors + '</div>' +
        '<span class="ib" data-act="undo" title="Rückgängig">' + I('undo') + '</span><span class="ib" style="color:var(--l2)" data-act="toast" data-arg="Gesichert um ' + hhmm(nowSec()) + '">' + I('checkc') + '</span></div>' +
        '<div class="main" style="flex:1;position:relative;min-height:0;display:flex;flex-direction:column">' + hint +
        '<div class="body" style="background:#fff">' + page + '</div></div>' +
        '<div class="bar pb"><span class="ch' + (pageNo === 0 ? ' off' : '') + '" data-act="page" data-arg="-1">' + I('back') + '</span>' +
        '<div class="pg"><div class="h">Seite ' + (pageNo + 1) + ' von ' + S.examPages + '</div><div class="cap s2">' + (isPaper ? 'Lösungsseite ' + pageNo + ' (Kariert)' : 'Aufgabenblatt 1, Seite 1') + '</div></div>' +
        '<span class="ch' + (pageNo >= S.examPages - 1 ? ' off' : '') + '" data-act="page" data-arg="1">' + I('fwd') + '</span><span class="sp" style="flex:1"></span>' +
        '<span class="bp" data-act="addPage">' + I('docplus') + ' Lösungsseite</span></div>';
    }
  };

  SCR['s-submitted'] = {
    role: 's', parent: 's-work', hidden: true,
    cap: '<b>Abgegeben.</b> Danach ist das Blatt weg vom iPad. Die Arbeit kommt erst nach der Korrektur zurück in die Mappe.',
    render: function () {
      return nav({ back: true, title: 'Mathematik' }) + '<div class="body" style="padding-top:8px">' +
        sec(null, [row(msg('trayup', 'Abgegeben', 'Du hast deine Arbeit abgegeben. Was du geschrieben hast, ist auf dem Schul-Server. Du siehst deine Arbeit wieder, wenn deine Lehrkraft sie zurückgibt.'))]) + '</div>';
    }
  };

  SCR['s-returned'] = {
    role: 's', chip: 'Zurückgegeben & berichtigen', parent: 's-work',
    cap: '<b>Zurückgegebene Arbeit.</b> Rot die Korrektur der Lehrkraft, grün die eigene Berichtigung. Das Auge blendet die Korrektur aus.',
    render: function () {
      var trail = '<span class="grpc"><span data-act="toggleCorr" title="Korrektur zeigen">' + I(S.showCorrection ? 'eye' : 'eyeslash') + '</span><span data-act="toast" data-arg="Extra-Seite für die Berichtigung angelegt" style="font-size:17px">' + I('docplus') + ' Extra-Seite</span><span data-act="toast" data-arg="Note & Kommentar">' + I('sidebar') + '</span></span>';
      return nav({ back: true, title: 'Mathematik', trail: trail }) +
        '<div class="esplit"><div class="main"><div class="strip"><span>' + CLASSROOM + ' · ' + dS(-42) + '</span><span class="sp" style="flex:1"></span><span class="callout">' + I('ipad') + ' Auf diesem iPad gespeichert</span></div>' +
        '<div class="body" style="background:#fff;padding-bottom:120px"><div data-ink="ret">' + scaled(sheet(SHEET1, returnedLayers(S.showCorrection)), 780) + '</div></div>' + pkPalette('#1e9e45') + '</div>' +
        '<div class="side">' +
        sec(null, [row('<div><div class="cap s2">Note</div><div style="font-size:44px;font-weight:700;line-height:1.05">2</div></div><div style="margin-left:24px"><div class="cap s2">Punkte</div><div class="t3 h">10 / 12</div></div>'), row('<span class="s2 fn">Zurückgegeben am ' + dS(-28) + ', 14:05</span>')]) +
        sec('Kommentar deines Lehrers', [row('<span>Gut gemacht! Bei Aufgabe 2 nochmal genau rechnen.</span>')]) +
        sec('Berichtigung', [row('<span class="acc" style="display:flex;gap:10px;align-items:center" data-act="submitBerichtigung">' + I('plane') + ' Berichtigung abgeben</span>')],
          'Deine Berichtigung bleibt privat auf diesem iPad, bis du sie abgibst. Abgeben geht auch zu Hause: Sie wartet dann sicher auf dem iPad und geht im Schul-WLAN an deinen Lehrer.') +
        sec(null, [row('<span class="org" style="display:flex;gap:10px;align-items:center">' + I('bubble') + ' Fehler in der Korrektur melden</span>')],
          'Wenn du denkst, dass bei der Korrektur etwas falsch ist: Beschreibe es kurz. Dein Lehrer korrigiert neu und gibt die Arbeit wieder zurück.') +
        '</div></div>';
    }
  };

  SCR['s-mywork'] = {
    role: 's', chip: 'Meine Arbeiten', parent: 's-class',
    cap: '<b>Meine Arbeiten.</b> Fertige Arbeiten selbst in Ordner sortieren, dazu eigene Hefte. Alles liegt nur auf dem iPad.',
    render: function () {
      return nav({ back: true, trail: '<span class="gc" data-act="toast" data-arg="Neues Heft oder neuer Ordner">' + I('plus') + ' Neu</span>' }) + '<div class="body"><div class="lt">Meine Arbeiten</div>' +
        sec('Ordner', [row('<span class="ico">' + I('folder') + '</span><span class="grow">Klassenarbeiten 9. Klasse</span><span class="s2">1</span>', { chev: true, act: 'toast', arg: 'Ordner öffnen' })]) +
        sec('Hefte', [row('<span class="ico" style="color:var(--org)">' + I('book') + '</span><div class="grow"><div class="h">Formelsammlung</div><div class="callout s2">4 Seiten · geändert ' + dS(-2) + ', 17:20</div></div>', { chev: true, act: 'toast', arg: 'Heft öffnen' })]) +
        sec('Abgelegte Arbeiten', [row('<span class="ico">' + I('doc') + '</span><div class="grow"><div><span class="h">Mathematik</span> <span class="grn cap">' + I('sealo') + ' Berichtigung abgegeben</span></div><div class="callout s2">' + CLASSROOM + ' · ' + dS(-84) + '</div></div><div style="text-align:right"><div class="t3 h">3</div><div class="cap s2">8 / 12</div></div>', { chev: true, act: 'toast', arg: 'Arbeit öffnen' })],
          'Tipp: Halte eine Arbeit gedrückt, um sie in einen Ordner zu legen.') + '</div>';
    }
  };

  SCR['s-lesson'] = {
    role: 's', chip: 'Unterrichts-Mappe', parent: 's-class', noBack: true,
    cap: '<b>Unterrichtsmodus: die Mappe.</b> Ein Heft pro Klasse mit Stift, Textmarker, Radierer, Lasso und mehr. Auf „Stift“ tippen öffnet die Farben, mit Maus oder Stift kannst du schreiben.',
    render: function () {
      var t = S.lessonTool;
      function lb(id, title, icon, ink) {
        return '<span class="lbtn' + (t === id ? ' on' : '') + '" data-act="ltool" data-arg="' + id + '">' + I(icon) + (ink ? '<span class="ul" style="background:' + ink + '"></span>' : '') + '<span>' + title + (t === id && (id === 'pen' || id === 'marker') ? ' ' + I('down', 'chev2') : '') + '</span></span>';
      }
      var tb = '<div class="ltb"><span class="lbtn" data-act="back">' + I('back') + '<span>Zurück</span></span><span class="lbtn" data-go="s-lessonpages">' + I('grid') + '<span>Seiten</span></span><span class="lsep"></span>' +
        lb('pen', 'Stift', 'nib', S.penColor) + lb('marker', 'Textmarker', 'marker', '#ffe100') + lb('eraser', 'Radierer', 'eraser') + lb('lasso', 'Lasso', 'lasso') + '<span class="lsep"></span>' +
        '<span class="lbtn" data-act="undo">' + I('undo') + '<span>Rückgängig</span></span><span class="lbtn off">' + I('redo') + '<span>Wiederholen</span></span><span class="sp" style="flex:1"></span>' +
        '<span class="lbtn" data-act="morePop">' + I('more') + '<span>Mehr</span></span></div>';
      var w = 1060, h = Math.round(w * 1.414);
      var p = '<div class="paper kar" style="width:' + w + 'px;height:' + h + 'px;margin:60px auto 40px;box-shadow:0 0 0 .5px rgba(0,0,0,.12)" data-ink="lesson">' +
        hw(95, 60, 'Satz des Pythagoras', INK.blue, 34) +
        hw(95, 150, 'Im rechtwinkligen Dreieck gilt:', '#141414', 24) +
        '<div style="position:absolute;left:180px;top:205px;width:260px;height:44px;background:rgba(255,225,0,.55);border-radius:6px"></div>' +
        hw(200, 200, 'a² + b² = c²', '#e02020', 34) +
        '<svg style="position:absolute;left:560px;top:150px" width="300" height="230" fill="none" stroke="' + INK.blue + '" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M30 200V30l240 170z"/><path d="M30 175h25v25"/></svg>' +
        hw(560, 270, 'b', INK.blue, 26) + hw(690, 384, 'a', INK.blue, 26) + hw(735, 248, 'c', '#e02020', 26) +
        hw(95, 300, 'c ist die längste Seite (Hypotenuse).', '#141414', 24) +
        hw(95, 420, 'Beispiel: 3² + 4² = 5²', INK.blue, 26) + hw(130, 465, '9 + 16 = 25 ✓', INK.blue, 26) + '</div>';
      var bb = '<div class="lbb"><span class="pb" style="border:0;padding:0;height:auto;gap:12px"><span class="ch off">' + I('back') + '</span><span style="text-align:center;min-width:150px"><div class="h sub">Seite 1 von 3</div><div class="cap s2">' + CLASSROOM + ' · Kariert</div></span><span class="ch" data-act="toast" data-arg="Seite 2">' + I('fwd') + '</span></span>' +
        '<span class="lbtn" data-act="toast" data-arg="Neue Seite angelegt">' + I('pagep') + '<span>Neue Seite</span></span><span class="lsep" style="margin-top:0"></span>' +
        '<span class="grow t2 h" style="color:var(--l1)">Satz des Pythagoras</span><span class="s2 sub" style="display:flex;gap:6px;align-items:center">' + I('cal') + ' 16.12.2026</span>' +
        '<span class="tagb' + (S.homework ? ' on' : '') + '" data-act="tag" data-arg="homework">' + I('house') + ' Hausaufgabe</span><span class="tagb star' + (S.favorite ? ' on' : '') + '" data-act="tag" data-arg="favorite">' + I(S.favorite ? 'starf' : 'star') + ' Favorit</span></div>';
      return tb + '<div class="body" style="background:var(--rim)">' + p + '</div>' + bb;
    }
  };

  SCR['s-lessonpages'] = {
    role: 's', parent: 's-lesson', hidden: true,
    cap: '<b>Seiten-Übersicht.</b> Alle Seiten des Hefts, dazu Favoriten, Hausaufgaben und eigene Ordner.',
    render: function () {
      function chip(t, on) { return '<span class="tagb' + (on ? ' on' : '') + '" style="height:40px;font-size:16px">' + t + '</span>'; }
      function thumb(n, title, inner) {
        return '<div style="width:200px"><div class="paper kar small" style="height:270px;border-radius:10px;overflow:hidden;box-shadow:0 0 0 1px var(--sep)' + (n === 1 ? ',0 0 0 3px var(--acc)' : '') + '">' + inner + '</div><div class="h" style="margin-top:8px">' + title + '</div><div class="cap s2">Seite ' + n + ' · 16.12.2026</div></div>';
      }
      return nav({ back: true, title: 'Seiten', trail: '<span class="gc" data-act="back">Fertig</span>' }) + '<div class="body"><div class="pad" style="padding-top:12px">' +
        '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-bottom:26px">' + chip(I('grid') + ' Alle (3)', true) + chip(I('star') + ' Favoriten (1)') + chip(I('house') + ' Hausaufgaben (1)') + chip(I('folderplus') + ' Neuer Ordner') + '</div>' +
        '<div style="display:flex;gap:28px;flex-wrap:wrap">' +
        thumb(1, 'Satz des Pythagoras', hw(14, 10, 'Satz des Pythagoras', INK.blue, 13) + hw(30, 60, 'a² + b² = c²', '#e02020', 15)) +
        thumb(2, 'Übungen S. 112', hw(14, 10, 'Übungen S. 112', INK.blue, 13) + hw(14, 40, 'Nr. 3a) c = 13', INK.blue, 12)) +
        thumb(3, 'Arbeitsblatt Brüche', '<div class="pdf" style="padding:14px;font-size:9px;background:#fff;height:100%"><b>Arbeitsblatt Brüche</b><br><br>1) Kürze: 12/18 =<br><br>2) Erweitere 3/4 auf Achtel</div>') +
        '</div></div></div>';
    }
  };

  // ===== LEHRKRAFT =====
  SCR['t-home'] = {
    role: 't', chip: 'Startseite', root: true,
    cap: '<b>Startseite der Lehrkraft.</b> Eigene Klassen als Kacheln, laufende Klassenarbeiten sind orange markiert.',
    render: function () {
      var run = S.phase === 'running';
      return homeNav('Thomas Brandt', 'Lehrer', 'person') + '<div class="body"><div class="lt">' + SCHOOL + '</div><div class="pad">' +
        '<div class="hd"><span class="t3">Meine Klassen</span><span class="bp" data-act="toast" data-arg="Klasse erstellen: Name eingeben, Klassen-Code und Passwort kommen von selbst">' + I('plus') + ' Klasse erstellen</span><span class="bb" data-act="toast" data-arg="Zeigt den QR-Code der Schule zum Einrichten der Schüler-iPads">' + I('qr') + ' Schüler-iPads einrichten</span></div>' +
        '<div class="tiles">' +
        tile(CLASSROOM, '26 Schüler', 'people', run ? 'Klassenarbeit läuft' : '1 Klassenarbeit angekündigt', run ? 'org' : 'acc', run, { go: 't-class' }) +
        tile('Mathe 7a', '28 Schüler', 'people', '1 Klassenarbeit angekündigt', 'acc', false, { act: 'toast', arg: 'In dieser Vorschau ist Mathe 9b ausgefüllt.' }) +
        tile('Physik 10c', '24 Schüler', 'people', '1 Entwurf', 'acc', false, { act: 'toast', arg: 'In dieser Vorschau ist Mathe 9b ausgefüllt.' }) +
        tile('Physik 8b', '27 Schüler', 'people', null, null, false, { act: 'toast', arg: 'In dieser Vorschau ist Mathe 9b ausgefüllt.' }) +
        '</div><div style="margin-top:30px"><div class="hd" style="margin-bottom:12px"><span class="t3" style="display:flex;gap:10px;align-items:center"><span class="acc">' + I('cal') + '</span>Bald gelöscht</span></div>' +
        '<div class="ecard" style="padding:16px 22px"><div class="h">Physik · Physik 10c</div><div class="s2 callout">Das Spickschutz-Protokoll wird am ' + dL(27) + ' gelöscht. Die Arbeit bleibt.</div></div>' +
        '<p class="fn s2" style="margin:10px 4px 0">Deine Schule hat Löschfristen festgelegt; der Server löscht dann automatisch. Wenn etwas länger bleiben muss (z. B. wegen eines Widerspruchs), kläre das bitte rechtzeitig mit der Schulleitung.</p></div>' +
        '</div></div>';
    }
  };

  SCR['t-class'] = {
    role: 't', chip: 'Klasse', parent: 't-home',
    cap: '<b>Eine Klasse.</b> Klassenarbeiten, Korrigieren, Mitschauen und Austeilen. Darunter die Schüler mit Nachteilsausgleich und die Zugangsdaten der Klasse.',
    render: function () {
      var run = S.phase === 'running';
      var rows = STUDENTS.slice(0, 26).map(function (s) {
        var bonus = s.name === 'Jonas Fischer' ? '<span class="cap acc" style="display:flex;gap:4px;align-items:center">' + I('clockplus') + ' +25 % Zeit</span>' : '';
        return row('<div class="grow"><div>' + s.name + '</div><div class="callout s2 mono">' + s.code + '</div>' + bonus + '</div><span class="acc t3">' + I('more') + '</span>');
      });
      return nav({ back: true }) + '<div class="body"><div class="lt">' + CLASSROOM + '</div>' +
        '<div style="margin:0 24px 24px"><div class="tiles">' +
        tile('Klassenarbeiten', 'Anlegen, Aufgabenblatt, freigeben, Prüfungsraum', 'doc', '1 Entwurf', 'acc', false, { go: 't-exams' }) +
        tile('Korrigieren', 'Korrigieren, Noten, zurückgeben', 'seal', '1 beendete Arbeit', 'acc', false, { go: 't-corrlist' }) +
        tile('Mitschauen', 'Im Unterricht die Mappen-Seite sehen – nur wenn der Schüler es erlaubt', 'eyef', null, null, false, { go: 't-watch' }) +
        tile('Austeilen', 'Arbeitsblatt (PDF) direkt in die Mappen der Klasse schicken', 'plane', null, null, false, { go: 't-share' }) + '</div></div>' +
        sec('Jetzt', [row('<span class="ico" style="color:var(--' + (run ? 'org' : 'acc') + ');font-size:26px">' + I(run ? 'playc' : 'peoplel') + '</span><div class="grow"><div class="t3 h">Mathematik</div><div class="s2">' + (run ? 'Läuft gerade – Prüfungsraum öffnen' : dS(0) + ', ' + hm2(START) + ' · Prüfungsraum öffnen') + '</div></div>', { chev: true, go: run ? 't-room' : 't-roomwait' })]) +
        sec(null, [row('<span class="acc" style="display:flex;gap:10px;align-items:center">' + I('personplus') + ' Schüler anlegen</span>'), row('<span class="acc" style="display:flex;gap:10px;align-items:center">' + I('peoplel') + ' Ganze Klasse anlegen</span>')],
          'Neue Schüler kommen direkt in diese Klasse. Jeder bekommt ein Start-Passwort (Zugangskarte zum Drucken).') +
        sec('Schüler in der Klasse (26)', rows, 'Nachteilsausgleich: Der Schüler bekommt in jeder Klassenarbeit dieser Klasse automatisch mehr Zeit. Das sehen nur du und der Schüler selbst.') +
        sec('Klasse', [lc('Name', CLASSROOM), lc('Klassen-Code', '<span class="mono">M9B-7KQ4</span>'), lc('Passwort', 'wurde beim Erstellen angezeigt')]) +
        sec(null, [row('<span class="red" style="display:flex;gap:10px;align-items:center">' + I('key') + ' Neues Klassen-Passwort</span>')], 'Nur nötig, wenn das Passwort vergessen wurde oder in falsche Hände geraten ist.') + '</div>';
    }
  };

  SCR['t-exams'] = {
    role: 't', chip: 'Klassenarbeiten', parent: 't-class',
    cap: '<b>Klassenarbeiten der Klasse.</b> Neue Arbeiten sind erst ein Entwurf. Nachschreib-Termine sehen nur die Schüler, die gefehlt haben.',
    render: function () {
      var run = S.phase === 'running';
      function er(title, when, status, extra, go) {
        return row('<span class="ico">' + I('doc') + '</span><div class="grow"><div class="t3 h">' + title + '</div><div class="s2">' + when + '</div>' + (extra || '') + '</div>' + status, { chev: true, go: go || 't-examdetail' });
      }
      return nav({ back: true, title: 'Klassenarbeiten · ' + CLASSROOM }) + '<div class="body" style="padding-top:10px">' +
        sec(null, [row('<span class="acc" style="display:flex;gap:10px;align-items:center" data-go="t-editor">' + I('plus') + ' Neue Klassenarbeit</span>', { go: 't-editor' })]) +
        sec(null, [
          er('Mathematik', dS(0) + ', ' + hm2(START) + ' · 45 Min.', bdg(run ? 'Läuft' : 'Freigegeben', run ? 'acc' : 'grn')),
          er('Mathematik', dS(35) + ', 08:00 · 45 Min.', bdg('Entwurf', 'org'), '<div class="cap org" style="display:flex;gap:4px;align-items:center">' + I('cal') + ' Nachschreiben: Jonas Fischer</div>', 't-examdetail'),
          er('Mathematik', dS(-42) + ', 10:35 · 45 Min.', bdg('Beendet', 'gry'), null, 't-corrlist')],
          'Neue Arbeiten sind zuerst ein Entwurf. Schüler sehen sie erst, wenn du sie freigibst.') + '</div>';
    }
  };

  SCR['t-examdetail'] = {
    role: 't', parent: 't-exams', hidden: true,
    cap: '<b>Eine Klassenarbeit.</b> Status, Termin, erlaubtes Material und das Aufgabenblatt. Von hier geht es in den Prüfungsraum.',
    render: function () {
      var run = S.phase === 'running';
      return nav({ back: true, title: 'Mathematik' }) + '<div class="body" style="padding-top:10px">' +
        sec(null, [row('<span class="grow">Status</span>' + bdg(run ? 'Läuft' : 'Freigegeben', run ? 'acc' : 'grn'))]) +
        sec(null, [row('<span class="acc" style="font-size:18px">' + I('peoplel') + '</span><span class="t3 h grow">Prüfungsraum öffnen</span>', { chev: true, go: run ? 't-room' : 't-roomwait' })], 'Dort siehst du live, wer da ist, startest und beendest die Arbeit und lässt Nachzügler rein.') +
        sec('Klassenarbeit', [lc('Fach', 'Mathematik'), lc('Klasse', CLASSROOM), lc('Termin', WD[D0.getDay()] + ', ' + dL(0) + ' um ' + hm2(START)), lc('Dauer', '45 Minuten')]) +
        sec('Erlaubtes Material', [lc('Stifte', 'Füller, Bleistift'), lc('Farben', 'Blau, Schwarz'), lc('Radierer', 'Nur für Bleistift'), lc('Blatt', 'Kariert'), lc('Taschenrechner', 'Nicht erlaubt')]) +
        sec('Aufgabenblatt (1 Datei)', [row('<span class="acc">' + I('docl') + '</span><span class="grow">Klassenarbeit-Nr2.pdf</span>')], 'Schüler sehen das Aufgabenblatt erst, wenn die Arbeit startet.') + '</div>';
    }
  };

  SCR['t-editor'] = {
    role: 't', chip: 'Neue Klassenarbeit', parent: 't-exams',
    cap: '<b>Neue Klassenarbeit.</b> Material nur aus festen Listen, einen Taschenrechner gibt es nie. Die Schalter lassen sich hier antippen.',
    render: function () {
      function t(key, label) { return row('<span class="grow">' + label + '</span>' + tg(S.toggles[key], 'toggle', key)); }
      return nav({ lead: '<span class="gc" data-act="back">Abbrechen</span>', title: 'Neue Klassenarbeit', trail: '<span class="gc pro" data-act="saveDraft">Als Entwurf speichern</span>' }) + '<div class="body" style="padding-top:10px">' +
        sec('Klassenarbeit', [lc('Klasse', CLASSROOM), row('<span class="tf">Mathematik</span>'),
          row('<span class="grow">Termin</span><span class="bb gray" style="min-height:34px">20.01.2027</span><span class="bb gray" style="min-height:34px">08:00</span>'),
          row('<span class="grow">Dauer: ' + S.duration + ' Minuten</span><span class="stp"><span data-act="dur" data-arg="-5">−</span><span data-act="dur" data-arg="5">+</span></span>')]) +
        sec('Stifte', [t('fountainPen', 'Füller'), t('ballpoint', 'Kugelschreiber'), t('pencil', 'Bleistift'), t('fineliner', 'Fineliner'), t('highlighter', 'Textmarker')]) +
        sec('Farben', [t('blue', 'Blau'), t('black', 'Schwarz'), t('red', 'Rot'), t('green', 'Grün')]) +
        sec('Radierer und Blatt', [row('<span class="grow">Radierer</span><span class="pk" data-act="cycle" data-arg="eraser">' + S.eraser + I('updown') + '</span>'), row('<span class="grow">Blatt</span><span class="pk" data-act="cycle" data-arg="paper">' + S.paper + I('updown') + '</span>')], 'Ein Taschenrechner ist nie erlaubt.') +
        sec('Aufgabenblatt (0 von 50 Dateien)', [row('<span class="acc" style="display:flex;gap:10px;align-items:center">' + I('docplus') + ' PDF aus Dateien</span>'), row('<span class="acc" style="display:flex;gap:10px;align-items:center">' + I('photo') + ' Foto aus Mediathek</span>'), row('<span class="acc" style="display:flex;gap:10px;align-items:center">' + I('qr') + ' Mit Kamera scannen</span>')],
          'PDFs und Fotos, je bis 20 MB. Schüler sehen das Aufgabenblatt erst, wenn die Arbeit startet.') + '</div>';
    }
  };

  function presence(kind, since, saved) {
    var m = { inExam: ['Drin', 'grn'], waiting: ['Im Warteraum', 'acc'], notHere: ['Nicht da', 'gry'], gone: ['Weg', 'red'] }[kind];
    return '<div style="text-align:right;display:flex;flex-direction:column;align-items:flex-end;gap:2px">' + bdg(m[0], m[1]) +
      (since ? '<span class="cap2 s2">seit ' + since + '</span>' : '') + (saved ? '<span class="cap2 s2">' + I('checkc') + ' gesichert ' + saved + '</span>' : '') + '</div>';
  }
  function roomStudents(running) {
    return STUDENTS.map(function (s, i) {
      var absent = s.name === 'Jonas Fischer' || s.name === 'Greta Sommer';
      var sub = running && (s.name === 'Clara Busch' || s.name === 'Emil Dietrich');
      var trail, extra = '';
      if (absent) trail = presence('notHere');
      else if (!running) trail = i % 7 === 3 ? presence('notHere') : presence('waiting', '10:3' + (i % 5));
      else if (sub) trail = '<div style="text-align:right">' + bdg('Abgegeben 10:4' + (s.name === 'Clara Busch' ? '0' : '1'), 'grn') + '<div class="cap acc" style="margin-top:4px">Wieder öffnen</div></div>';
      else {
        trail = presence('inExam', '10:35', '10:41:' + (40 + (i * 7) % 19));
        extra = '<div class="cap2 grn" style="display:flex;gap:4px;align-items:center;margin-top:2px">' + I('lock') + ' Apple-Prüfmodus</div>';
        if (s.name === 'Clara Busch' && S.studentQuestionOpen) extra += '<div class="cap2 org">' + I('handf') + ' Frage</div>';
      }
      return row('<div class="grow"><div class="h" style="font-weight:600">' + s.name + '</div><div class="cap s2">' + s.code + '</div>' + extra + '</div>' + trail);
    });
  }
  function watchTiles() {
    var list = [['Ben Albrecht', 3, 'schreibt', 'grn', '1/2'], ['Marie Bauer', 2, 'schreibt', 'grn', '1/2'], ['Karl Becker', 4, 'schreibt', 'grn', '1/2'], ['Clara Busch', 6, 'abgegeben', 'gry', '2/2'],
      ['Emil Dietrich', 6, 'abgegeben', 'gry', '2/2'], ['Hanna Engel', 3, 'schreibt', 'grn', '1/2'], ['Lina Graf', 5, 'schreibt', 'grn', '2/2'], ['Mats Hoffmann', 1, 'schreibt', 'grn', '1/1']];
    return '<div class="wgrid">' + list.map(function (w) {
      return '<div class="wt" style="--c:var(--' + w[3] + ')" data-go="t-watchone" data-arg="' + w[0] + '"><div class="pg"><div class="mini">' + sheet(SHEET2, ans2(w[1])) + '</div></div><div class="nm">' + w[0] + '</div><div class="st"><i></i>' + w[2] + '<span style="margin-left:auto">S. ' + w[4] + '</span></div></div>';
    }).join('') + '</div>';
  }

  SCR['t-room'] = {
    role: 't', chip: 'Prüfungsraum (läuft)', parent: 't-class', phase: 'running',
    cap: '<b>Prüfungsraum während der Arbeit.</b> Stille Fragen, Zeit verlängern, Nachricht an alle und die aktuelle Seite jedes Schülers (bis zu 10 Sekunden verzögert). Aufgenommen wird nichts.',
    render: function () {
      var q = S.studentQuestionOpen ? sec('<span class="org" style="display:flex;gap:8px;align-items:center">' + I('handf') + ' Fragen (1)</span>', [row('<span class="org">' + I('handf') + '</span><div class="grow"><div class="h">Clara Busch</div><div class="cap s2">seit 10:39</div></div><span class="bb" data-act="clearQuestion">Erledigt</span>')],
        'Diese Schüler haben eine Frage. Geh hin und tippe danach auf „Erledigt“. Der Schüler kann seine Frage auch selbst zurücknehmen.') : '';
      var ext = S.extended ? 'Schon um ' + S.extended + ' Min. verlängert. Einzelnen Schülern mehr Zeit geben: im Menü „…“ neben dem Namen.' : 'Einzelnen Schülern mehr Zeit geben: im Menü „…“ neben dem Namen.';
      return nav({ back: true, title: 'Prüfungsraum' }) + '<div class="body" style="padding-top:10px">' + q +
        sec('Mathematik · ' + CLASSROOM, [row('<span class="acc" style="display:flex;gap:10px;align-items:center">' + I('playc') + ' Läuft seit 10:35</span>'), row('<span class="s2">22 da · 0 warten auf Einlass · 2 abgegeben · 0 weg · 2 nicht da</span>')]) +
        sec(null, [row('<span class="acc" style="display:flex;gap:10px;align-items:center" class="grow">' + I('clockplus') + ' Zeit für alle</span><span class="sp" style="flex:1"></span><span class="bb" data-act="extend" data-arg="5">+5</span><span class="bb" data-act="extend" data-arg="10">+10</span><span class="bb" data-act="extend" data-arg="15">+15</span>'),
          row('<span class="acc grow" style="display:flex;gap:10px;align-items:center">' + I('bubble') + ' Nachricht an alle</span>', { act: 'toast', arg: 'Nachricht an alle: Schüler sehen sie still oben auf ihrem iPad' })], ext) +
        sec(null, [row('<span class="acc" style="display:flex;gap:10px;align-items:center">' + I('ruler') + ' Material ändern</span>', { act: 'toast', arg: 'Material ändern: alle Schüler sehen sofort eine kurze Meldung' })], 'Z. B. Radierer oder Bleistift vergessen. Alle Schüler sehen sofort eine kurze Meldung.') +
        sec(null, [row('<span class="bb red wide" data-act="endAsk">' + I('stop') + ' Arbeit beenden</span>')], 'Ist die Zeit um, endet die Arbeit automatisch für alle. Hier kannst du sie früher beenden.') +
        sec('Seiten der Schüler', ['<div>' + watchTiles() + '</div>'], 'Zeigt die Seite, an der jeder gerade schreibt (bis zu 10 Sek. verzögert). Antippen zum Vergrößern. Es wird nichts aufgenommen.') +
        sec(null, [row('<span class="ico">' + I('list') + '</span><span class="grow">Protokoll</span>', { chev: true, act: 'toast', arg: 'Protokoll: Screenshots, App verlassen, Verbindung – mit Uhrzeit' }),
          row('<span class="ico">' + I('trayfull') + '</span><span class="grow">Abgaben</span><span class="s2">2 abgegeben</span>', { chev: true, act: 'toast', arg: 'Abgaben: Clara Busch, Emil Dietrich' }),
          row('<span class="ico">' + I('clip') + '</span><span class="grow">Korrigieren &amp; zurückgeben</span>', { chev: true, go: 't-corrlist' })],
          'Im Protokoll steht mit Uhrzeit, wer einen Screenshot gemacht, die App verlassen oder die Verbindung verloren hat. Nur du siehst es.') +
        sec('Schüler in der Klasse (26)', roomStudents(true)) + '</div>';
    }
  };

  SCR['t-roomwait'] = {
    role: 't', chip: 'Prüfungsraum (vor dem Start)', parent: 't-class', phase: 'waiting',
    cap: '<b>Prüfungsraum vor dem Start.</b> Die Lehrkraft sieht, wer im Warteraum ist, und startet die Arbeit für alle gleichzeitig.',
    render: function () {
      return nav({ back: true, title: 'Prüfungsraum' }) + '<div class="body" style="padding-top:10px">' +
        sec('Mathematik · ' + CLASSROOM, [row('<span class="acc" style="display:flex;gap:10px;align-items:center">' + I('hourglass') + ' Warteraum – noch nicht gestartet</span>'), row('<span class="s2">21 da · 0 weg · 5 nicht da</span>')]) +
        sec(null, [row('<span class="bp wide lg" data-act="teacherStartAsk">' + I('play') + ' Arbeit starten</span>')]) +
        sec(null, [row('<span class="ico">' + I('list') + '</span><span class="grow">Protokoll</span>', { chev: true }), row('<span class="ico">' + I('trayfull') + '</span><span class="grow">Abgaben</span><span class="s2">0 abgegeben</span>', { chev: true }), row('<span class="ico">' + I('clip') + '</span><span class="grow">Korrigieren &amp; zurückgeben</span>', { chev: true })],
          'Im Protokoll steht mit Uhrzeit, wer einen Screenshot gemacht, die App verlassen oder die Verbindung verloren hat. Nur du siehst es.') +
        sec('Schüler in der Klasse (26)', roomStudents(false)) + '</div>';
    }
  };

  SCR['t-watchone'] = {
    role: 't', parent: 't-room', hidden: true,
    cap: '<b>Seite eines Schülers, groß.</b> Nur solange die Arbeit läuft. Danach ist alles sofort aus dem Speicher.',
    render: function () {
      var name = S.watchName || 'Ben Albrecht';
      return nav({ back: true, title: name }) + '<div class="strip"><span class="h" style="color:var(--l1)">Aufgabenblatt 1</span><span class="acc callout">' + I('pencil') + ' schreibt hier</span><span class="sp" style="flex:1"></span><span>Stand ' + hhmm(nowSec()) + ':' + (10 + nowSec() % 50) + '</span></div>' +
        '<div class="body" style="background:var(--bg)"><div style="width:700px;margin:20px auto;box-shadow:0 2px 12px rgba(0,0,0,.15)">' + scaled(sheet(SHEET2, ans2(name === 'Clara Busch' || name === 'Emil Dietrich' ? 6 : 3)), 700) + '</div></div>' +
        '<div class="bar pb" style="justify-content:center"><span class="ch off">' + I('back') + '</span><span class="h" style="min-width:160px;text-align:center">Seite 1 von 2</span><span class="ch">' + I('fwd') + '</span></div>';
    }
  };

  function pkPalette(selected) {
    var cols = ['#000', '#007aff', '#34c759', '#ffcc00', '#ff3b30'];
    function tool(body, on) { return '<span class="tool' + (on ? ' on' : '') + '">' + body + '</span>'; }
    var pen = '<svg viewBox="0 0 26 74" width="26" height="74"><path d="M7 74V24l6-20 6 20v50z" fill="#f4f4f4" stroke="#ccc"/><path d="M10 14l3-10 3 10z" fill="' + (selected || '#ff3b30') + '"/><rect x="7" y="30" width="12" height="3" fill="' + (selected || '#ff3b30') + '"/></svg>';
    var fl = '<svg viewBox="0 0 26 74" width="26" height="74"><path d="M7 74V26l4-14h4l4 14v48z" fill="#f4f4f4" stroke="#ccc"/><path d="M12 12V2h2v10z" fill="#333"/><rect x="7" y="50" width="12" height="3" fill="#000"/></svg>';
    var hl = '<svg viewBox="0 0 26 74" width="26" height="74"><path d="M5 74V28l4-6h8l4 6v46z" fill="#f4f4f4" stroke="#ccc"/><path d="M9 22l2-10h5l1 10z" fill="#ffd60a"/><rect x="5" y="44" width="16" height="4" fill="#ffd60a"/></svg>';
    var er = '<svg viewBox="0 0 26 74" width="26" height="74"><path d="M5 74V22h16v52z" fill="#f4f4f4" stroke="#ccc"/><path d="M5 22v-8a4 4 0 0 1 4-4h8a4 4 0 0 1 4 4v8z" fill="#f2a0a0"/></svg>';
    var la = '<svg viewBox="0 0 26 74" width="26" height="74"><path d="M7 74V26l6-18 6 18v48z" fill="#f4f4f4" stroke="#ccc"/><path d="M9 20h8M8 26h10" stroke="#999" stroke-dasharray="2 2"/></svg>';
    var ru = '<svg viewBox="0 0 26 74" width="26" height="74"><rect x="3" y="4" width="20" height="70" rx="2" fill="#f4f4f4" stroke="#ccc"/><path d="M3 14h6M3 22h4M3 30h6M3 38h4M3 46h6M3 54h4M3 62h6" stroke="#999"/></svg>';
    return '<div class="pkp"><span class="rb">' + I('undo') + '</span><span class="rb" style="opacity:.5">' + I('redo') + '</span>' +
      tool(pen, true) + tool(fl) + tool(hl) + tool(er) + tool(la) + tool(ru) +
      '<span class="cl">' + cols.map(function (c) { return '<i style="background:' + c + '"' + (c === (selected === '#1e9e45' ? '#34c759' : '#ff3b30') ? ' class="on"' : '') + '></i>'; }).join('') + '<i style="background:conic-gradient(red,yellow,lime,cyan,blue,magenta,red)"></i></span><span class="rb">' + I('more') + '</span></div>';
  }

  SCR['t-corrlist'] = {
    role: 't', chip: 'Korrigieren', parent: 't-class',
    cap: '<b>Korrigieren.</b> Notensystem, Punkte und Notenschlüssel für die ganze Arbeit. Korrigieren geht, sobald jemand abgegeben hat.',
    render: function () {
      var rows = STUDENTS.map(function (s) {
        var trail, info = '';
        if (s.name === 'Clara Busch') trail = (S.corrFinished ? bdg('Fertig korrigiert', 'grn') : bdg('In Arbeit', 'org')) + '<div style="text-align:right;margin-left:12px"><div class="t3 h">1</div><div class="cap s2">9,5 / 10</div></div>';
        else if (s.name === 'Emil Dietrich') trail = bdg('Noch nicht korrigiert', 'gry');
        else if (s.name === 'Jonas Fischer' || s.name === 'Greta Sommer') { trail = '<span>Fehlt</span>' + tg(s.name === 'Jonas Fischer', 'noop'); info = '<div class="cap s2">Nicht mitgeschrieben</div>'; }
        else { info = '<div class="cap s2">Schreibt noch</div>'; trail = ''; }
        return row('<div class="grow"><div class="h">' + s.name + '</div><div class="cap s2">' + s.code + '</div>' + info + '</div>' + trail, s.name === 'Clara Busch' ? { chev: true, go: 't-corr' } : (s.name === 'Emil Dietrich' ? { chev: true, act: 'toast', arg: 'Emil Dietrich korrigieren' } : null));
      });
      return nav({ back: true }) + '<div class="body"><div class="lt">Korrigieren</div>' +
        sec('Bewertung', [row('<span class="grow">Notensystem</span><span class="pk">Noten 1–6' + I('updown') + '</span>'), row('<span class="grow">Mit Punkten</span>' + tg(true)),
          row('<span class="grow">Höchstpunktzahl</span><span class="s2">10</span>'), row('<span class="grow">Notenschlüssel</span>' + tg(true)), lc('Notenschlüssel ansehen / ändern', '4 ab 50 % (5 P.)', { chev: true })],
          'Gilt für alle Schüler dieser Arbeit. Punkte in halben Schritten (z. B. 17,5). Mit Notenschlüssel wird die Note aus den Punkten ausgerechnet. Du kannst sie beim Korrigieren trotzdem ändern.') +
        sec(null, [row('<span class="acc" style="font-size:22px">' + I('retall') + '</span><span class="h grow">Alle zurückgeben' + (S.corrFinished ? ' (1)' : '') + '</span>', { cls: 'dis' }), row('<span class="callout s2">Noch nicht korrigiert: 1 · ' + (S.corrFinished ? 'Fertig korrigiert: 1' : 'In Arbeit: 1') + '</span>')],
          'Korrigieren kannst du schon, sobald ein Schüler abgegeben hat. Zurückgeben geht erst, wenn die Arbeit beendet ist.') +
        sec('Nachschreiben', [row('<span class="acc" style="display:flex;gap:10px;align-items:center">' + I('calplus') + ' Nachschreiben planen (1)</span>')], 'Für Schüler, die nicht mitgeschrieben haben. Die neue Arbeit sehen nur sie. Sie steht danach als Entwurf in der Liste der Klassenarbeiten; dort prüfst du sie und gibst sie frei.') +
        sec('Schüler (26)', rows, '„Fehlt“ vermerkst du bei Schülern, die nicht mitgeschrieben haben. Das sehen nur du und die Schule, nicht die anderen Schüler.') +
        sec('Notenspiegel', ['<div style="display:flex;justify-content:space-around;padding:14px 10px">' + [1, 2, 3, 4, 5, 6].map(function (n) { return '<div style="text-align:center"><div class="t3 h">' + (n === 1 ? 1 : 0) + '</div><div class="cap s2">Note ' + n + '</div></div>'; }).join('') + '</div>'],
          'Aus den eingetragenen Noten (auch noch nicht zurückgegebene). Tendenzen (+/–) zählen als ganze Note. 2 Schüler fehlen.') + '</div>';
    }
  };

  SCR['t-corr'] = {
    role: 't', chip: 'Korrektur', parent: 't-corrlist',
    cap: '<b>Korrektur.</b> Rot auf einer eigenen Ebene, die Schrift des Schülers bleibt unverändert. Rechts Note, Punkte und Kommentar. Gespeichert wird sofort.',
    render: function () {
      var trail = '<span class="grpc"><span title="Voriger Schüler">' + I('up') + '</span><span class="txt">2 / 26</span><span title="Nächster Schüler">' + I('down') + '</span></span><span class="gb">' + I('sidebar') + '</span>';
      return nav({ back: true, title: 'Clara Busch', trail: trail }) +
        '<div class="esplit"><div class="main"><div class="strip"><span class="mono">' + stu('Clara Busch').code + '</span>' + (S.corrFinished ? bdg('Fertig korrigiert', 'grn') : bdg('In Arbeit', 'org')) + '<span class="sp" style="flex:1"></span><span>' + I('checkc') + ' Gespeichert</span></div>' +
        '<div class="body" style="background:#fff;padding-bottom:120px"><div data-ink="corr">' + scaled(sheet(SHEET2, ans2(6) + redMarks()), 780) + '</div></div>' + pkPalette('#ff3b30') + '</div>' +
        '<div class="side">' +
        sec('Bewertung', [row('<span class="grow">Note</span><span class="pk">1' + I('updown') + '</span>'), row('<span class="grow">Punkte</span><span>9,5</span><span class="s2">/ 10</span>')]) +
        sec('Kommentar für den Schüler', [row('<span style="min-height:90px">Sauber gerechnet, weiter so!</span>')]) +
        sec(null, [row('<span class="grow">Fertig korrigiert</span>' + tg(S.corrFinished, 'corrFinished')), row('<span class="s2">' + I('checkc') + ' Gespeichert</span>')], '„Alle zurückgeben“ in der Übersicht gibt nur Arbeiten mit „Fertig korrigiert“ zurück.') +
        sec(null, [row('<span class="acc" style="display:flex;gap:10px;align-items:center;opacity:.4">' + I('ret') + ' Jetzt zurückgeben</span>')], 'Zurückgeben geht erst, wenn die Klassenarbeit beendet ist.') +
        '</div></div>';
    }
  };

  SCR['t-share'] = {
    role: 't', chip: 'Arbeitsblatt austeilen', parent: 't-class',
    cap: '<b>Arbeitsblatt austeilen.</b> Ein PDF geht direkt von iPad zu iPad in die Mappen der Klasse, ohne Server und ohne Internet.',
    render: function () {
      var sending = S.shared > 0;
      var body = sec('Arbeitsblatt', [row('<span class="acc" style="display:flex;gap:10px;align-items:center">' + I('docplus') + ' Anderes PDF auswählen</span>'), row('<span class="ico">' + I('docl') + '</span><div class="grow"><div class="h">Bruchrechnen Übung</div><div class="cap s2">2 Seiten</div></div>')]);
      if (!sending) body += sec(null, [row('<span class="bp wide lg" data-act="share">' + I('plane') + ' An die Klasse austeilen</span>')], 'Kommt bei allen Schülern dieser Klasse an, die hier im Raum sind.');
      else body += sec('Bruchrechnen Übung', [row('<span class="acc" style="font-size:26px">' + I('radio') + '</span><div class="grow"><div class="t2 h" data-shared>Angekommen bei ' + S.shared + ' von 26</div><div class="s2">23 iPads der Klasse in der Nähe</div></div>'),
        row('<span class="s2 callout">Sucht weiter – wer später kommt oder die App öffnet, bekommt das Blatt auch.</span>'), row('<span class="bb wide" data-act="shareDone">Fertig</span>')],
        '„Fertig“ beendet das Austeilen. Das Blatt bleibt in den Mappen der Schüler.');
      body += sec('So funktioniert es', [row('<span class="acc">' + I('radio') + '</span><span>Geht direkt von iPad zu iPad im Raum – ohne Server und ohne Internet.</span>'), row('<span class="acc">' + I('lock') + '</span><span>Nur iPads dieser Klasse können das Blatt öffnen.</span>'), row('<span class="acc">' + I('penslash') + '</span><span>Während einer Klassenarbeit kommt nichts an (Mappe ist zu).</span>')],
        'Die Schüler brauchen nur ExamClass offen und angemeldet. Das Blatt landet von selbst hinten in ihrer Mappe dieser Klasse.');
      return nav({ back: true, title: 'Arbeitsblatt austeilen' }) + '<div class="body" style="padding-top:10px">' + body + '</div>';
    }
  };

  SCR['t-watch'] = {
    role: 't', chip: 'Mitschauen', parent: 't-class',
    cap: '<b>Mitschauen im Unterricht.</b> Jeder Schüler wird gefragt. Die Lehrkraft sieht nur, wer erlaubt, und nur die gerade offene Seite. Gespeichert wird nichts.',
    render: function () {
      if (S.watchEnded) {
        return nav({ back: true, title: 'Mitschauen' }) + '<div class="body"><div class="msg" style="margin-top:120px"><span class="big" style="color:var(--l2)">' + I('eyeslash') + '</span><div class="t2">Mitschauen ist beendet</div><div class="s2">Alle Bilder sind gelöscht.</div><span class="bp" data-act="watchRestart">Neu starten</span></div></div>';
      }
      var st = [['Ben Albrecht', 'page', 'Seite 2 · Übungen S. 112'], ['Marie Bauer', 'page', 'Seite 1 · Satz des Pythagoras'], ['Karl Becker', 'asking'], ['Clara Busch', 'page', 'Seite 2 · Übungen S. 112'], ['Emil Dietrich', 'declined'],
        ['Hanna Engel', 'page', 'Seite 1 · Satz des Pythagoras'], ['Jonas Fischer', 'notOpen'], ['Lina Graf', 'page', 'Seite 3 · Arbeitsblatt Brüche'], ['Mats Hoffmann', 'asking'], ['Nele Jansen', 'page', 'Seite 2 · Übungen S. 112']];
      var txt = { asking: ['noch keine Antwort', 'qmark'], declined: ['nicht erlaubt', 'eyeslash'], notOpen: ['Mappe nicht offen', 'bookl'] };
      var tiles = st.map(function (s) {
        var inner = s[1] === 'page'
          ? '<div class="paper kar small" style="position:absolute;inset:0">' + hw(10, 8, s[2].split(' · ')[1], INK.blue, 12) + hw(16, 40, s[2].indexOf('Pyth') > 0 ? 'a² + b² = c²' : '3a) c = 13', '#e02020', 12) + '</div>'
          : '<div style="position:absolute;inset:0;background:var(--card);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;color:var(--l2);font-size:14px;text-align:center"><span style="font-size:26px">' + I(txt[s[1]][1]) + '</span>' + txt[s[1]][0] + '</div>';
        return '<div class="wt"><div class="pg" style="aspect-ratio:.72;border-color:var(--sep);border-width:1px">' + inner + '</div><div class="nm">' + s[0] + '</div><div class="st" style="font-size:14px">' + (s[2] || txt[s[1]][0]) + '</div></div>';
      }).join('');
      return nav({ back: true, title: 'Mitschauen', trail: '<span class="gc red" data-act="watchEnd">Beenden</span>' }) + '<div class="body"><div class="pad" style="padding-top:12px">' +
        '<p class="callout s2" style="margin:0 0 12px">Die iPads deiner Schüler fragen jetzt: „Erlauben“ oder „Nicht erlauben“. Du siehst nur, wer erlaubt – und nur die Seite, die gerade in der Unterrichts-Mappe offen ist. Es wird nichts gespeichert.</p>' +
        '<p class="h" style="margin:0 0 6px">6 zeigen · 2 noch keine Antwort · 1 nicht erlaubt · 1 Mappe nicht offen</p>' +
        '<div class="wgrid" style="padding:10px 0">' + tiles + '</div></div></div>';
    }
  };

  // ===== SCHUL-ADMIN =====
  SCR['a-home'] = {
    role: 'a', chip: 'Verwaltung', root: true,
    cap: '<b>Schul-Admin.</b> Lizenz und Plätze, nächtliche Datensicherung, Konten anlegen und Löschfristen. Arbeiten der Klassen sieht der Admin nicht.',
    render: function () {
      function use(t, u, m, icon) {
        var part = Math.min(1, u / m), c = part >= 1 ? 'acc' : part >= .9 ? 'org' : 'acc';
        if (t !== 'Schul-Admins' && part >= 1) c = 'red';
        return row('<div class="grow"><div style="display:flex;align-items:center;gap:10px"><span class="acc">' + I(icon) + '</span><span class="grow">' + t + '</span><span class="s2">' + u + ' von ' + m + '</span></div>' +
          '<div style="height:4px;border-radius:2px;background:var(--fill2);margin-top:8px"><div style="height:4px;border-radius:2px;width:' + Math.round(part * 100) + '%;background:var(--' + c + ')"></div></div></div>');
      }
      function addb(t, icon) { return '<span class="bb" style="flex:1;flex-direction:column;min-height:84px;border-radius:20px;font-size:16px;gap:6px;white-space:normal;text-align:center" data-act="toast" data-arg="' + t + '"><span style="font-size:24px">' + I(icon) + '</span>' + t + '</span>'; }
      var teachers = [['Thomas Brandt', 'brandt', '4 Klassen'], ['Sabine Keller', 'keller', '3 Klassen'], ['Anna Novak', 'novak', '2 Klassen'], ['Jan Petersen', 'petersen', null, true], ['Mehmet Yilmaz', 'yilmaz', '5 Klassen']];
      var studs = STUDENTS.slice(0, 8).map(function (s, i) { return [s.name, s.code.toUpperCase(), '1 Klasse', i === 2]; });
      var list = (S.adminTab === 'teacher' ? teachers : studs).map(function (r) {
        return row('<span class="acc" style="width:28px;text-align:center">' + I(S.adminTab === 'teacher' ? 'person' : 'cap') + '</span><div class="grow"><div class="h">' + r[0] + '</div><div class="callout s2 mono">' + r[1] + '</div><div style="display:flex;gap:8px;margin-top:4px">' +
          (r[3] ? bdg('Start-Passwort noch nicht geändert', 'org') : '') + (r[2] ? bdg(r[2], 'gry') : '') + '</div></div><span class="acc t3">' + I('more') + '</span>');
      });
      return homeNav('Petra Lorenz', 'Schul-Admin', 'gearf') + '<div class="body"><div class="lt">' + SCHOOL + '</div>' +
        sec('Lizenz', [lc('Lizenz gültig bis', '01.09.2027 (noch ' + daysTo(2027, 9, 1) + ' Tage)'), use('Lehrkräfte', 38, 60, 'person'), use('Schüler', 512, 700, 'cap'), use('Schul-Admins', 2, 2, 'gearf')], 'Plätze zählen nur aktive Konten. Entfernte Konten geben ihren Platz sofort frei.') +
        sec('Datensicherung', [row('<span class="grn" style="display:flex;gap:10px;align-items:center">' + I('shield') + ' Die Daten der Schule werden jede Nacht gesichert.</span>'), lc('Letzte Sicherung', 'heute, 02:00 · 184 MB'), lc('Vorhanden', '14 Sicherungen')],
          'Verschlüsselt auf dem Schul-Server. Jede Sicherung bleibt 14 Tage.') +
        '<div style="display:flex;gap:12px;margin:0 24px 24px">' + addb('Lehrkraft anlegen', 'personplus') + addb('Schüler anlegen', 'personplus') + addb('Ganze Klasse anlegen', 'peoplel') + addb('Schüler-iPads einrichten', 'qr') + '</div>' +
        '<div style="margin:0 24px 24px" class="seg"><span class="' + (S.adminTab === 'teacher' ? 'on' : '') + '" data-act="adminTab" data-arg="teacher">Lehrkräfte</span><span class="' + (S.adminTab === 'student' ? 'on' : '') + '" data-act="adminTab" data-arg="student">Schüler</span></div>' +
        sec(S.adminTab === 'teacher' ? 'Lehrkräfte (38)' : 'Schüler (512)', list.concat(S.adminTab === 'student' ? [row('<span class="acc">Weitere laden (8 von 512)</span>')] : [])) +
        sec('Löschfristen', [row('<span class="grow">Arbeiten</span><span class="s2">' + S.work + ' Monate nach der Rückgabe</span><span class="stp"><span data-act="ret" data-arg="work,-1">−</span><span data-act="ret" data-arg="work,1">+</span></span>'),
          row('<span class="grow">Spickschutz-Protokoll</span><span class="s2">' + S.proto + ' ' + (S.proto === 1 ? 'Monat' : 'Monate') + ' nach dem Ende</span><span class="stp"><span data-act="ret" data-arg="proto,-1">−</span><span data-act="ret" data-arg="proto,1">+</span></span>'),
          (S.proto > S.work ? row('<span class="red">Das Protokoll darf nicht länger bleiben als die Arbeit.</span>') : ''),
          lc('Bald gelöscht (30 Tage)', '<span class="org">3 Arbeiten, 2 Protokolle</span>'), lc('Zuletzt aufgeräumt', dS(NOW0 >= 6.5 * 3600 ? 0 : -1) + ', 06:00')].filter(Boolean),
          'Der Server löscht selbst: die ganze Arbeit (Schrift, Korrektur, Note, Aufgabenblatt) und das Protokoll. Lehrkräfte sehen 30 Tage vorher, welche ihrer Arbeiten bald gelöscht werden.') + '</div>';
    }
  };

  var ROLES = {
    s: { name: 'Schüler', home: 's-home', groups: [['Allgemein', ['s-login', 's-home', 's-class']], ['Unterrichtsmodus', ['s-lesson', 's-mywork']], ['Arbeitsmodus', ['s-work', 's-wait', 's-exam', 's-returned']]] },
    t: { name: 'Lehrkraft', home: 't-home', groups: [['Allgemein', ['t-home', 't-class']], ['Klassenarbeit', ['t-exams', 't-editor', 't-roomwait', 't-room', 't-corrlist', 't-corr']], ['Unterricht', ['t-share', 't-watch']]] },
    a: { name: 'Schul-Admin', home: 'a-home', groups: [['Schule', ['a-home']]] }
  };

  // ---------- Darstellung ----------
  function statusBar() {
    var t = hhmm(nowSec());
    return '<div class="sb"><span data-clock>' + t + '</span><span class="dt" data-date>' + sbDate() + '</span><span>ExamClass</span><span class="r">' + I('wifi') + '<span class="bat">100</span></span></div>';
  }
  function chainTo(id) {
    var chain = [id], cur = SCR[id];
    while (cur && cur.parent) { chain.unshift(cur.parent); cur = SCR[cur.parent]; }
    return chain;
  }
  function top() { return S.stack[S.stack.length - 1]; }
  var lastDir = '';
  function render(dir) {
    var id = top(), scr = SCR[id];
    var scrollKeep = {};
    ec.querySelectorAll('.body').forEach(function (b, i) { scrollKeep[i] = b.scrollTop; });
    ec.className = 'ec ' + S.theme;
    ec.innerHTML = statusBar() + '<div class="scr' + (dir && !reduce ? ' ' + dir : '') + '">' + scr.render() + overlays() + '</div>';
    if (!dir) ec.querySelectorAll('.body').forEach(function (b, i) { if (scrollKeep[i]) b.scrollTop = scrollKeep[i]; });
    setupInk();
    renderChips();
    var cap = scr.cap || '';
    if (scr.capAction) cap += '<br><button class="go" type="button" data-cap="' + scr.capAction[0] + '">' + scr.capAction[1] + '</button>';
    capEl.innerHTML = cap;
  }
  function overlays() {
    var o = '';
    if (S.dlg) {
      o += '<div class="shade dim" data-act="closeDlg"></div><div class="dlg" style="' + (S.dlg.pos || 'right:24px;top:70px') + '"><div class="dt">' + S.dlg.title + '</div>' + (S.dlg.msg ? '<div class="dm">' + S.dlg.msg + '</div>' : '') +
        S.dlg.buttons.map(function (b) { return '<div class="db' + (b.cls ? ' ' + b.cls : '') + '" data-act="' + b.act + '">' + b.text + '</div>'; }).join('') + '</div>';
    }
    if (S.pop === 'pen') {
      var cols = ['#141414', '#8e8e93', '#e02020', '#1452cc', '#1a9641', '#ffcc00', '#ff8c00', '#8e3fcf', '#f25ba6', '#8b5a2b'];
      o += '<div class="shade" data-act="closePop"></div><div class="pop" style="left:12px;top:92px;width:420px">' +
        '<h5>Farbe</h5><div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:16px">' + cols.map(function (c) { return '<span class="dot' + (S.penColor === c ? ' on' : '') + '" data-act="penColor" data-arg="' + c + '"><i style="background:' + c + '"></i></span>'; }).join('') + '<span class="dot"><i style="background:conic-gradient(red,yellow,lime,cyan,blue,magenta,red)"></i></span></div>' +
        '<h5>Stärke</h5><div style="display:flex;align-items:center;gap:18px;margin-bottom:16px">' + [6, 10, 14, 18, 24].map(function (d, i) { return '<span data-act="penWidth" data-arg="' + i + '" style="width:46px;height:46px;border-radius:50%;display:flex;align-items:center;justify-content:center;cursor:pointer;' + (S.penWidth === i ? 'background:color-mix(in srgb,var(--acc) 18%,transparent)' : '') + '"><i style="width:' + d + 'px;height:' + d + 'px;border-radius:50%;background:' + S.penColor + '"></i></span>'; }).join('') + '</div>' +
        '<h5>Stift</h5><div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px">' + ['Kugelschreiber', 'Füller', 'Pinsel', 'Fineliner'].map(function (k) { var on = S.penKind === k; return '<span data-act="penKind" data-arg="' + k + '" style="height:50px;border-radius:12px;display:flex;align-items:center;justify-content:space-between;padding:0 16px;cursor:pointer;' + (on ? 'background:color-mix(in srgb,var(--acc) 25%,transparent);box-shadow:inset 0 0 0 1px var(--acc)' : 'background:var(--fill2)') + '">' + k + (on ? I('check') : '') + '</span>'; }).join('') + '</div>' +
        '<h5>Deckkraft</h5><div style="display:flex;align-items:center;gap:16px"><div style="flex:1;height:6px;border-radius:3px;background:var(--acc);position:relative"><i style="position:absolute;right:-4px;top:-11px;width:38px;height:28px;border-radius:14px;background:#fff;box-shadow:0 2px 6px rgba(0,0,0,.25)"></i></div><span style="font-size:18px">100 %</span></div></div>';
    }
    if (S.pop === 'more') {
      function mi(t, ic) { return '<div class="mi" data-act="toast" data-arg="' + t + '">' + t + I(ic) + '</div>'; }
      o += '<div class="shade" data-act="closePop"></div><div class="pop menu" style="right:12px;top:72px;padding:8px 0">' +
        '<div class="mh">Hilfsmittel</div>' + mi('Lineal', 'ruler') + mi('Geodreieck', 'triangle') + mi('Zirkel', 'compass') + mi('Lupe', 'loupe') + '<hr>' +
        '<div class="mh">Einfügen</div>' + mi('Text', 'textf') + mi('Formen', 'shapes') + mi('Zettel', 'note') + mi('Bild', 'photo') + mi('Aufkleber', 'smile') + '<hr>' +
        mi('Neue Seite', 'pagep') + mi('Suchen', 'search') + mi('Teilen', 'share') + mi('Seite', 'docl') + '</div>';
    }
    if (S.toast) o += '<div class="bubble" style="top:auto;bottom:24px;cursor:default;animation:ecbub .3s ease">' + S.toast + '</div>';
    return o;
  }
  function renderChips() {
    var r = ROLES[S.role], cur = top(), chain = S.stack;
    var html = '';
    r.groups.forEach(function (g) {
      if (r.groups.length > 1) html += '<span class="grp">' + g[0] + '</span>';
      g[1].forEach(function (id) {
        var on = id === cur || (SCR[cur].hidden && chain.indexOf(id) === chain.length - 2);
        html += '<button type="button" data-chip="' + id + '" aria-current="' + (on ? 'true' : 'false') + '">' + SCR[id].chip + '</button>';
      });
    });
    chipsEl.innerHTML = html;
    root.querySelectorAll('[data-role]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-role') === S.role ? 'true' : 'false'); });
    root.querySelectorAll('[data-theme]').forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-theme') === S.theme ? 'true' : 'false'); });
  }
  function go(id, dir) {
    var scr = SCR[id];
    if (scr.phase) S.phase = scr.phase;
    if (id === 's-exam') { S.showHint = true; }
    S.pop = null; S.dlg = null;
    S.stack = chainTo(id);
    render(dir || 'in');
  }
  function push(id) {
    var scr = SCR[id];
    if (scr.phase) S.phase = scr.phase;
    S.pop = null; S.dlg = null;
    S.stack.push(id);
    render('in');
  }
  function back() {
    S.pop = null; S.dlg = null;
    if (S.stack.length > 1) S.stack.pop();
    render('out');
  }
  var toastTimer;
  function toast(t) {
    S.toast = t; render();
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { S.toast = null; render(); }, 2600);
  }

  // ---------- Aktionen ----------
  var ACT = {
    back: back,
    toast: function (a) { toast(a); },
    noop: function () {},
    signout: function () {
      S.dlg = { title: 'Abmelden?', msg: 'Zum Anmelden brauchst du danach wieder dein Passwort.', pos: 'right:24px;top:72px', buttons: [{ text: 'Abmelden', act: 'doSignout', cls: 'red' }, { text: 'Abbrechen', act: 'closeDlg', cls: 'b' }] }; render();
    },
    doSignout: function () { S.dlg = null; S.loginRole = S.role === 't' ? 'teacher' : S.role === 'a' ? 'admin' : 'student'; S.role = 's'; go('s-login'); },
    closeDlg: function () { S.dlg = null; render(); },
    closePop: function () { S.pop = null; render(); },
    loginRole: function (a) { S.loginRole = a; render(); },
    login: function () { var m = { student: 's', teacher: 't', admin: 'a' }; S.role = m[S.loginRole]; go(ROLES[S.role].home); },
    consent: function () { S.consent = true; render(); },
    consentStart: function () { S.consent = true; S.stack[S.stack.length - 1] = 's-exam'; S.showHint = true; render('in'); },
    enterExam: function () {},
    tool: function (a) { S.tool = a; render(); },
    color: function (a) { S.color = a; render(); },
    question: function () { S.question = !S.question; S.studentQuestionOpen = S.question || S.studentQuestionOpen; render(); },
    hideHint: function () { S.showHint = false; render(); },
    page: function (a) { var n = S.examPage + Number(a); if (n >= 0 && n < S.examPages) { S.examPage = n; render(); } },
    addPage: function () { S.examPages++; S.examPage = S.examPages - 1; render(); },
    undo: function () {
      var key = ec.querySelector('[data-ink]'); key = key && key.getAttribute('data-ink');
      if (key && S.ink[key] && S.ink[key].length) { S.ink[key].pop(); render(); }
    },
    submitAsk: function () {
      var written = 1 + Object.keys(S.ink).filter(function (k) { return k.indexOf('exam-p') === 0 && k !== 'exam-p0' && S.ink[k].length; }).length;
      S.dlg = { title: 'Arbeit jetzt abgeben?', msg: S.examPages + ' Seiten, davon ' + written + ' beschrieben. Danach kannst du nicht mehr schreiben. Du siehst die Arbeit erst wieder, wenn deine Lehrkraft sie zurückgibt.', pos: 'right:14px;top:72px', buttons: [{ text: 'Jetzt abgeben', act: 'submit' }, { text: 'Weiterschreiben', act: 'closeDlg', cls: 'b' }] };
      render();
    },
    submit: function () { S.dlg = null; S.stack[S.stack.length - 1] = 's-submitted'; render('in'); },
    toggleCorr: function () { S.showCorrection = !S.showCorrection; render(); },
    submitBerichtigung: function () {
      S.dlg = { title: 'Berichtigung abgeben?', msg: 'Dein Lehrer sieht dann deine Berichtigung (alle Seiten, auf denen du etwas geschrieben hast). Gibst du später nochmal ab, ersetzt das die alte Fassung.', pos: 'right:24px;top:300px', buttons: [{ text: 'Abgeben', act: 'berDone' }, { text: 'Abbrechen', act: 'closeDlg', cls: 'b' }] }; render();
    },
    berDone: function () { S.dlg = null; toast('Berichtigung abgegeben'); },
    ltool: function (a) {
      if (S.lessonTool === a && (a === 'pen' || a === 'marker')) { S.pop = a === 'pen' ? 'pen' : null; render(); return; }
      S.lessonTool = a; render();
    },
    morePop: function () { S.pop = 'more'; render(); },
    penColor: function (a) { S.penColor = a; render(); },
    penWidth: function (a) { S.penWidth = Number(a); render(); },
    penKind: function (a) { S.penKind = a; render(); },
    tag: function (a) { S[a] = !S[a]; render(); },
    toggle: function (a) { S.toggles[a] = !S.toggles[a]; render(); },
    dur: function (a) { S.duration = Math.max(5, Math.min(300, S.duration + Number(a))); render(); },
    cycle: function (a) {
      var lists = { eraser: ['Kein Radierer', 'Nur für Bleistift', 'Für alles'], paper: ['Liniert', 'Kariert', 'Blanko'] };
      var l = lists[a]; S[a] = l[(l.indexOf(S[a]) + 1) % l.length]; render();
    },
    saveDraft: function () { back(); toast('Als Entwurf gespeichert'); },
    clearQuestion: function () { S.studentQuestionOpen = false; S.question = false; render(); },
    extend: function (a) {
      S.dlg = { title: '+' + a + ' Min. für alle', msg: 'Alle, die noch schreiben, sehen sofort das neue Ende (still, ohne Ton). Wer schon abgegeben hat oder dessen Zeit um ist, bleibt fertig.', pos: 'left:430px;top:220px', buttons: [{ text: '+' + a + ' Min. für alle', act: 'doExtend' }, { text: 'Abbrechen', act: 'closeDlg', cls: 'b' }], arg: Number(a) };
      render();
    },
    doExtend: function () { S.extended += S.dlg.arg; S.dlg = null; render(); },
    endAsk: function () {
      S.dlg = { title: 'Arbeit beenden?', msg: 'Alle Schüler werden sofort aus der Arbeit genommen. Das kann nicht rückgängig gemacht werden.', pos: 'left:430px;top:300px', buttons: [{ text: 'Arbeit beenden', act: 'closeDlg', cls: 'red' }, { text: 'Abbrechen', act: 'closeDlg', cls: 'b' }] }; render();
    },
    teacherStartAsk: function () {
      S.dlg = { title: 'Arbeit starten?', msg: '21 von 26 Schülern sind im Warteraum. Sie sehen sofort das Aufgabenblatt.', pos: 'left:430px;top:180px', buttons: [{ text: 'Arbeit starten', act: 'teacherStart' }, { text: 'Abbrechen', act: 'closeDlg', cls: 'b' }] }; render();
    },
    teacherStart: function () { S.dlg = null; S.phase = 'running'; S.stack[S.stack.length - 1] = 't-room'; render('in'); },
    corrFinished: function () { S.corrFinished = !S.corrFinished; render(); },
    share: function () {
      S.shared = 3; render();
      var t = setInterval(function () {
        if (top() !== 't-share' || S.shared === 0) { clearInterval(t); return; }
        S.shared = Math.min(23, S.shared + 2 + Math.floor(Math.random() * 3));
        var el = ec.querySelector('[data-shared]'); if (el) el.textContent = 'Angekommen bei ' + S.shared + ' von 26';
        if (S.shared >= 23) clearInterval(t);
      }, 600);
    },
    shareDone: function () { S.shared = 0; back(); },
    watchEnd: function () { S.watchEnded = true; render(); },
    watchRestart: function () { S.watchEnded = false; render(); },
    adminTab: function (a) { S.adminTab = a; render(); },
    ret: function (a) { var p = a.split(','); S[p[0]] = Math.max(1, Math.min(60, S[p[0]] + Number(p[1]))); render(); }
  };

  ec.addEventListener('click', function (e) {
    var el = e.target.closest('[data-act],[data-go]');
    if (!el || !ec.contains(el)) return;
    root.classList.add('touched');
    var act = el.getAttribute('data-act'), goId = el.getAttribute('data-go'), arg = el.getAttribute('data-arg');
    if (act && ACT[act]) { e.stopPropagation(); ACT[act](arg); if (act !== 'enterExam') return; }
    if (goId) {
      if (goId === 't-watchone') S.watchName = arg;
      if (goId === 's-exam' && !S.consent) goId = 's-started';
      if (goId === 's-exam') S.showHint = true;
      push(goId);
    }
  });
  chipsEl.addEventListener('click', function (e) {
    var b = e.target.closest('[data-chip]'); if (!b) return;
    root.classList.add('touched');
    var id = b.getAttribute('data-chip');
    if (id === 's-exam') S.consent = true;
    if (id === 's-wait') S.consent = false;
    if (id === 't-watch') S.watchEnded = false;
    go(id);
  });
  root.querySelectorAll('[data-role]').forEach(function (b) {
    b.addEventListener('click', function () {
      root.classList.add('touched');
      S.role = b.getAttribute('data-role');
      go(ROLES[S.role].home);
    });
  });
  root.querySelectorAll('[data-theme]').forEach(function (b) {
    b.addEventListener('click', function () {
      root.classList.add('touched');
      S.theme = b.getAttribute('data-theme'); render();
    });
  });
  capEl.addEventListener('click', function (e) {
    var b = e.target.closest('[data-cap]'); if (!b) return;
    if (b.getAttribute('data-cap') === 'startExam') {
      S.phase = 'running';
      S.stack[S.stack.length - 1] = S.consent ? 's-exam' : 's-started';
      S.showHint = true;
      render('in');
    }
  });

  // ---------- Schreiben mit Maus oder Stift ----------
  function inkStyle(key) {
    if (key === 'lesson') {
      var t = S.lessonTool;
      if (t === 'marker') return { color: '#ffe100', width: 22, alpha: .5, kind: 'marker' };
      if (t === 'eraser') return { erase: true, any: true };
      if (t === 'lasso') return null;
      return { color: S.penColor, width: [2, 3, 4.5, 6, 9][S.penWidth], alpha: 1, kind: 'pen' };
    }
    if (key.indexOf('exam') === 0) {
      if (S.tool === 'eraser') return { erase: true, any: false };
      if (S.tool === 'pencil') return { color: INK.graphite, width: 1.8, alpha: .85, kind: 'pencil' };
      return { color: INK[S.color], width: 2.6, alpha: 1, kind: 'pen' };
    }
    if (key === 'corr') return { color: '#ff3b30', width: 2.6, alpha: 1, kind: 'pen' };
    if (key === 'ret') return { color: '#1e9e45', width: 2.6, alpha: 1, kind: 'pen' };
    return null;
  }
  function scale() { return parseFloat(getComputedStyle(shell).getPropertyValue('--s')) || 1; }
  function setupInk() {
    ec.querySelectorAll('[data-ink]').forEach(function (host) {
      var key = host.getAttribute('data-ink');
      var w = host.offsetWidth, h = host.offsetHeight;
      if (!w || !h) return;
      var c = document.createElement('canvas');
      c.className = 'ink';
      var dpr = Math.min(2, (window.devicePixelRatio || 1) * scale());
      c.width = Math.round(w * dpr); c.height = Math.round(h * dpr);
      c.style.width = w + 'px'; c.style.height = h + 'px';
      if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
      host.appendChild(c);
      var ctx = c.getContext('2d');
      ctx.scale(dpr, dpr);
      var strokes = S.ink[key] = S.ink[key] || [];
      function draw() {
        ctx.clearRect(0, 0, w, h);
        strokes.forEach(function (s) {
          ctx.globalAlpha = s.alpha; ctx.strokeStyle = s.color; ctx.lineWidth = s.width; ctx.lineCap = s.kind === 'marker' ? 'butt' : 'round'; ctx.lineJoin = 'round';
          ctx.beginPath();
          s.pts.forEach(function (p, i) { if (i) ctx.lineTo(p[0], p[1]); else ctx.moveTo(p[0], p[1]); });
          if (s.pts.length === 1) ctx.lineTo(s.pts[0][0] + .1, s.pts[0][1]);
          ctx.stroke();
        });
        ctx.globalAlpha = 1;
      }
      draw();
      var cur = null, style = null;
      function pos(e) { var r = c.getBoundingClientRect(), k = r.width / w; return [(e.clientX - r.left) / k, (e.clientY - r.top) / k]; }
      function erase(p) {
        for (var i = strokes.length - 1; i >= 0; i--) {
          var s = strokes[i];
          if (!style.any && s.kind !== 'pencil') continue;
          if (s.pts.some(function (q) { return Math.abs(q[0] - p[0]) < 10 && Math.abs(q[1] - p[1]) < 10; })) { strokes.splice(i, 1); draw(); }
        }
      }
      c.addEventListener('pointerdown', function (e) {
        if (e.pointerType === 'touch') return; // Finger: Seite scrollen wie auf dem iPad
        style = inkStyle(key); if (!style) return;
        e.preventDefault(); c.setPointerCapture(e.pointerId);
        root.classList.add('touched');
        if (S.showHint && key.indexOf('exam') === 0) { S.showHint = false; var b = ec.querySelector('.bubble'); if (b) b.remove(); }
        if (style.erase) { cur = 'erase'; erase(pos(e)); return; }
        cur = { color: style.color, width: style.width, alpha: style.alpha, kind: style.kind, pts: [pos(e)] };
        strokes.push(cur); draw();
      });
      c.addEventListener('pointermove', function (e) {
        if (!cur) return;
        if (cur === 'erase') { erase(pos(e)); return; }
        cur.pts.push(pos(e)); draw();
      });
      function end() { cur = null; }
      c.addEventListener('pointerup', end); c.addEventListener('pointercancel', end);
    });
  }

  // ---------- Größe ----------
  function fit() {
    var w = shell.clientWidth;
    if (w) shell.style.setProperty('--s', (w / 1180).toFixed(4));
  }
  if ('ResizeObserver' in window) new ResizeObserver(fit).observe(shell); else window.addEventListener('resize', fit);
  fit();

  // ---------- Uhr ----------
  setInterval(function () {
    var t = ec.querySelector('[data-timer]'); if (t) t.textContent = remText();
    var c = ec.querySelector('[data-clock]'); if (c) c.textContent = hhmm(nowSec());
    var dd = ec.querySelector('[data-date]'); if (dd) { var ds = sbDate(); if (dd.textContent !== ds) dd.textContent = ds; }
  }, 1000);

  // Start: Schüler schreibt Klassenarbeit (wie das bisherige Bild)
  S.consent = true;
  go('s-exam', '');
})();
