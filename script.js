
  // ─── PAGE NAVIGATION ───
  function showPage(name) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById('page-' + name).classList.add('active');
    document.querySelectorAll('.nav-links a').forEach(a => {
      a.classList.toggle('active', a.getAttribute('data-page') === name);
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
    initFadeIns();
    return false;
  }

  // ─── MOBILE MENU ───
  function toggleMenu() {
    document.getElementById('mobileMenu').classList.toggle('open');
  }
  function closeMenu() {
    document.getElementById('mobileMenu').classList.remove('open');
  }

  // ─── NAV SCROLL ───
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 40);
  });

  // ─── FADE IN ON SCROLL ───
  function initFadeIns() {
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e, i) => {
        if (e.isIntersecting) {
          setTimeout(() => e.target.classList.add('visible'), i * 80);
          obs.unobserve(e.target);
        }
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('#page-' + getCurrentPage() + ' .fade-in').forEach(el => {
      if (!el.classList.contains('visible')) obs.observe(el);
    });
  }
  function getCurrentPage() {
    const active = document.querySelector('.page.active');
    return active ? active.id.replace('page-', '') : 'home';
  }

  // ─── TOAST ───
  let toastTimer;
  function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.classList.remove('show'), 2500);
  }

  // ─── NEWSLETTER ───
  function subscribeNewsletter() {
    const email = document.getElementById('nlEmail').value;
    if (!email || !email.includes('@')) { showToast('Please enter a valid email!'); return; }
    showToast('Subscribed successfully! ✓');
    document.getElementById('nlEmail').value = '';
  }

  // ─── CONTACT FORM ───
  function sendContact() {
    const name = document.getElementById('cName').value;
    const email = document.getElementById('cEmail').value;
    const msg = document.getElementById('cMsg').value;
    if (!name || !email || !msg) { showToast('Please fill all fields!'); return; }
    showToast('Message sent! We\'ll reply soon ✓');
    document.getElementById('cName').value = '';
    document.getElementById('cEmail').value = '';
    document.getElementById('cMsg').value = '';
  }

  // ─── COLLECTION FILTER ───
  function filterCollection(cat, btn) {
    document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    document.querySelectorAll('#collectionGrid .shoe-card').forEach(card => {
      const c = card.getAttribute('data-cat');
      card.style.display = (cat === 'all' || c === cat) ? 'block' : 'none';
    });
  }

  // ─── GALLERY TABS ───
  document.querySelectorAll('#page-gallery .filter-tab').forEach(tab => {
    tab.addEventListener('click', function() {
      document.querySelectorAll('#page-gallery .filter-tab').forEach(t => t.classList.remove('active'));
      this.classList.add('active');
    });
  });

  // ─── INIT ───
  window.addEventListener('load', () => { initFadeIns(); });
