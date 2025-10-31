// script.js — interaktivitas: nav toggle, modal, form validation
document.addEventListener('DOMContentLoaded', () => {
  // header nav toggle (mobile)
  const navToggle = document.getElementById('navToggle');
  const nav = document.getElementById('nav');
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    nav.setAttribute('aria-expanded', String(!expanded));
  });

  // set year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Portfolio modal
  const modal = document.getElementById('modal');
  const modalImg = document.getElementById('modalImg');
  const modalTitle = document.getElementById('modalTitle');
  const modalDesc = document.getElementById('modalDesc');
  const modalView = document.getElementById('modalView');
  const modalClose = document.getElementById('modalClose');

  document.querySelectorAll('.pc-thumb').forEach(btn => {
    btn.addEventListener('click', () => {
      const img = btn.dataset.img || '';
      const title = btn.dataset.title || '';
      const desc = btn.dataset.desc || '';
      modalImg.src = img;
      modalImg.alt = title;
      modalTitle.textContent = title;
      modalDesc.textContent = desc;
      modalView.href = img; // contoh: link ke halaman proyek
      openModal();
    });
  });

  function openModal() {
    modal.setAttribute('aria-hidden', 'false');
    // trap focus
    modal.querySelector('.modal-close').focus();
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.getAttribute('aria-hidden') === 'false') closeModal();
  });

  // Contact form validation (real-time + on submit)
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');

  // helper validators
  const isEmailLike = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  const isPhoneLike = (v) => /^\+?\d{7,15}$/.test(v);
  const isContactValid = (v) => isEmailLike(v) || isPhoneLike(v);

  const showMessage = (msg, ok = true) => {
    feedback.textContent = msg;
    feedback.style.color = ok ? 'green' : '';
  };

  // real-time validation
  ['name','email','subject','message'].forEach(id => {
    const el = document.getElementById(id);
    el && el.addEventListener('input', () => validateField(el));
  });

  function validateField(el) {
    const val = el.value.trim();
    if (!val) { setInvalid(el, 'Wajib diisi'); return false; }

    if (el.id === 'name' && val.length < 2) { setInvalid(el, 'Nama terlalu pendek'); return false; }
    if (el.id === 'email') {
      if (!isContactValid(val)) { setInvalid(el, 'Gunakan email yang valid atau nomor WA (mis: +628...)'); return false; }
    }
    if (el.id === 'message' && val.length < 10) { setInvalid(el, 'Pesan minimal 10 karakter'); return false; }
    setValid(el);
    return true;
  }

  function setInvalid(el, msg) {
    el.setAttribute('aria-invalid','true');
    el.style.borderColor = '#e11d48';
    // small inline message (accessible)
    let note = el.nextElementSibling;
    if (!note || !note.classList || !note.classList.contains('field-note')) {
      note = document.createElement('div'); note.className = 'field-note'; note.style.color = '#e11d48'; note.style.fontSize = '0.9rem';
      el.parentNode.insertBefore(note, el.nextSibling);
    }
    note.textContent = msg;
  }

  function setValid(el) {
    el.removeAttribute('aria-invalid');
    el.style.borderColor = '';
    let note = el.nextElementSibling;
    if (note && note.classList && note.classList.contains('field-note')) note.remove();
  }

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    feedback.textContent = '';

    const fields = ['name','email','subject','message'];
    let ok = true;
    fields.forEach(id => {
      const el = document.getElementById(id);
      if (!validateField(el)) ok = false;
    });

    if (!ok) {
      showMessage('Periksa kembali form Anda. Ada field yang belum valid.', false);
      return;
    }

    // Simulasi submit (UTS: cukup client-side).
    // Di implementasi nyata: kirim via fetch() ke endpoint server atau gunakan Email API / Google Forms.
    showMessage('Pesan terkirim. Terima kasih!');

    // optionally clear form
    form.reset();
    // remove any validation notes
    document.querySelectorAll('.field-note').forEach(n => n.remove());
  });

  // accessibility: smooth scrolling for internal nav links
  document.querySelectorAll('a.nav-link').forEach(a => {
    a.addEventListener('click', (e) => {
      // collapse nav if mobile
      if (navToggle.offsetParent !== null && nav.getAttribute('aria-expanded') === 'true') {
        navToggle.click();
      }
    });
  });
});
