// ExamClass Webseite: kleine Helfer für Navigation und Einblendungen.
// Keine externen Skripte, keine Cookies, kein Tracking.
(function () {
  var doc = document.documentElement;
  doc.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Navigation: Hintergrund beim Scrollen, Menü auf kleinen Bildschirmen
  var nav = document.querySelector('.nav');
  function onScroll() {
    if (nav) nav.classList.toggle('scrolled', window.scrollY > 8);
    updateTimeline();
  }
  var menu = document.querySelector('.menu-btn');
  if (menu && nav) {
    menu.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      menu.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    nav.querySelectorAll('ul a').forEach(function (a) {
      a.addEventListener('click', function () {
        nav.classList.remove('open');
        menu.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // Einblenden beim Scrollen, jedes Element nur einmal
  var items = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('in'); });
  }

  // Linien in Zeichnungen: Länge messen, damit sie sich sauber "zeichnen"
  document.querySelectorAll('.dv-draw').forEach(function (p) {
    try { p.style.setProperty('--len', Math.ceil(p.getTotalLength()) + 1); } catch (e) {}
  });

  // Ablauf: Linie füllt sich beim Scrollen, Schritte leuchten auf
  var tl = document.querySelector('.timeline');
  var fill = tl && tl.querySelector('.fill');
  var steps = tl ? tl.querySelectorAll('.step') : [];
  function updateTimeline() {
    if (!tl) return;
    var r = tl.getBoundingClientRect();
    var mid = window.innerHeight * 0.55;
    var h = Math.max(0, Math.min(r.height - 20, mid - r.top));
    fill.style.height = h + 'px';
    steps.forEach(function (s) {
      var top = s.getBoundingClientRect().top;
      s.classList.toggle('on', top < mid);
    });
  }

  // Hero-Zeichnung: Bei "weniger Bewegung" sofort das fertige Bild zeigen
  var hero = document.getElementById('hero-ipad');
  if (hero && reduce && hero.setCurrentTime) {
    try { hero.pauseAnimations(); hero.setCurrentTime(60); } catch (e) {}
  }

  // Weitere iPad-Bilder: Schrift erscheint erst, wenn das Bild im Blick ist
  var plays = document.querySelectorAll('svg.play');
  plays.forEach(function (s) {
    if (!s.pauseAnimations) return;
    try { s.pauseAnimations(); s.setCurrentTime(reduce ? 60 : 0); } catch (e) {}
  });
  if (!reduce && plays.length) {
    var start = function (s) { try { s.setCurrentTime(0); s.unpauseAnimations(); } catch (e) {} };
    if ('IntersectionObserver' in window) {
      var po = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) {
          if (e.isIntersecting) { start(e.target); po.unobserve(e.target); }
        });
      }, { threshold: 0.45 });
      plays.forEach(function (s) { po.observe(s); });
    } else {
      plays.forEach(start);
    }
  }

  // Technik-Seite: aktuellen Abschnitt in der Unternavigation markieren
  var sub = document.querySelectorAll('.subnav a');
  if (sub.length && 'IntersectionObserver' in window) {
    var map = {};
    sub.forEach(function (a) { map[a.getAttribute('href').slice(1)] = a; });
    var so = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        sub.forEach(function (a) { a.classList.remove('on'); });
        var a = map[e.target.id];
        if (a) {
          a.classList.add('on');
          var bar = a.parentNode;
          bar.scrollTo({ left: a.offsetLeft - bar.clientWidth / 2 + a.clientWidth / 2, behavior: reduce ? 'auto' : 'smooth' });
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    Object.keys(map).forEach(function (id) {
      var s = document.getElementById(id);
      if (s) so.observe(s);
    });
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', updateTimeline);
  onScroll();

  var y = document.getElementById('jahr');
  if (y) y.textContent = new Date().getFullYear();

  // iPad-Bilder: oben links stehen immer die aktuelle Uhrzeit und das Datum (wie auf einem echten iPad)
  var clocks = document.querySelectorAll('svg.ipad [data-clock]');
  var dates = document.querySelectorAll('svg.ipad [data-date]');
  if (clocks.length || dates.length) {
    var WD = ['Sonntag', 'Montag', 'Dienstag', 'Mittwoch', 'Donnerstag', 'Freitag', 'Samstag'];
    var MON = ['Jan.', 'Feb.', 'März', 'Apr.', 'Mai', 'Juni', 'Juli', 'Aug.', 'Sept.', 'Okt.', 'Nov.', 'Dez.'];
    var tick = function () {
      var d = new Date(), m = d.getMinutes();
      var t = d.getHours() + ':' + (m < 10 ? '0' : '') + m;
      var dt = WD[d.getDay()] + ' ' + d.getDate() + '. ' + MON[d.getMonth()];
      clocks.forEach(function (c) { if (c.textContent !== t) c.textContent = t; });
      dates.forEach(function (c) { if (c.textContent !== dt) c.textContent = dt; });
    };
    tick();
    setInterval(tick, 5000);
  }
})();
