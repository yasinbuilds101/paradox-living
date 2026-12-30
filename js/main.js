// Paradox Living — shared behaviour: nav, reveals, form handling
(function () {
  'use strict';

  // ---- marked-as-loaded (for masthead line reveal) ----
  window.addEventListener('load', function () {
    document.documentElement.classList.add('loaded');
  });
  // Fallback in case load already fired
  if (document.readyState === 'complete') {
    document.documentElement.classList.add('loaded');
  }

  // ---- mobile nav ----
  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.site-header__nav');
  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    nav.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      }
    });
  }

  // ---- scroll reveals ----
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var revealables = document.querySelectorAll('.reveal');
  if (reduce || !('IntersectionObserver' in window)) {
    revealables.forEach(function (el) { el.classList.add('revealed'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealables.forEach(function (el) { io.observe(el); });
  }

  // ---- mailto-backed enquiry forms ----
  // Builds a structured message and opens the visitor's mail client — a genuine,
  // zero-backend submission path. Falls back to a plain mailto link.
  function initForm(form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var to = 'info@paradoxliving.com.au';
      var get = function (name) {
        var el = form.querySelector('[name="' + name + '"]');
        return el ? el.value.trim() : '';
      };
      var subjectSel = form.querySelector('[name="topic"]');
      var subject = subjectSel && subjectSel.value
        ? subjectSel.options[subjectSel.selectedIndex].text
        : 'Website enquiry';
      var subjectPrefix = form.getAttribute('data-subject-prefix') || 'Paradox Living website';
      var lines = [];
      var name = get('name');
      if (name) lines.push('Name: ' + name);
      var email = get('email');
      if (email) lines.push('Email: ' + email);
      var phone = get('phone');
      if (phone) lines.push('Phone: ' + phone);
      var who = form.querySelector('[name="who"]:checked');
      if (who) lines.push('Enquiry is about: ' + who.value);
      var interest = get('interest');
      if (interest) lines.push('Service of interest: ' + interest);
      var message = get('message');
      if (message) lines.push('', 'Message:', message);
      var mailto = 'mailto:' + encodeURIComponent(to) +
        '?subject=' + encodeURIComponent(subjectPrefix + ' — ' + subject) +
        '&body=' + encodeURIComponent(lines.join('\n'));
      window.location.href = mailto;
      var note = form.querySelector('.form-note--sent');
      if (note) note.hidden = false;
    });
  }
  document.querySelectorAll('form[data-mailto]').forEach(initForm);
})();
