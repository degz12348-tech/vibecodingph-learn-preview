/* VibeCodingPH Learn component behaviour (v1). No inline handlers: everything hooks onto data- attributes.
   Load with <script src="/vibecodingph-learn-preview/static/design/components.js" defer></script> (the Worker adds the CSP nonce).
   - Mobile menu:  <button class="menu-btn" data-menu-toggle aria-controls="ID" aria-expanded="false">
   - Drawer:       <button data-drawer-open="ID">  <aside class="drawer" id="ID" role="dialog" aria-modal="true">  <button data-drawer-close>
   - Tabs:         <div role="tablist" data-tabs> <button role="tab" aria-controls="P" aria-selected="true"> ... <div role="tabpanel" id="P">
   - Toggle chips: <button class="chip" aria-pressed="false" data-chip-toggle>
   - Validation:   <form data-validate novalidate> with .field > .input[required] + .field-error[id]  */
(function () {
  'use strict';
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  var FOCUSABLE = 'a[href],button:not([disabled]),input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])';

  // ---- Mobile menu ----
  $$('[data-menu-toggle]').forEach(function (btn) {
    var panel = document.getElementById(btn.getAttribute('aria-controls'));
    if (!panel) return;
    panel.hidden = true;
    btn.addEventListener('click', function () {
      var open = btn.getAttribute('aria-expanded') !== 'true';
      btn.setAttribute('aria-expanded', String(open));
      panel.hidden = !open;
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && btn.getAttribute('aria-expanded') === 'true') { btn.setAttribute('aria-expanded', 'false'); panel.hidden = true; btn.focus(); }
    });
  });

  // ---- Drawer (focus kept inside while open, Esc and backdrop close it) ----
  var lastOpener = null;
  function backdropFor(d) { var n = d.nextElementSibling; return n && n.classList.contains('drawer-backdrop') ? n : null; }
  function openDrawer(d, opener) {
    lastOpener = opener || document.activeElement;
    d.classList.add('is-open'); d.removeAttribute('aria-hidden');
    document.body.classList.add('has-drawer-open');
    $$('[data-drawer-open="' + d.id + '"]').forEach(function (b) { b.setAttribute('aria-expanded', 'true'); });
    var f = d.querySelector('[data-drawer-close]') || d.querySelector(FOCUSABLE);
    if (f) setTimeout(function () { f.focus(); }, 30);
  }
  function closeDrawer(d) {
    d.classList.remove('is-open'); d.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('has-drawer-open');
    $$('[data-drawer-open="' + d.id + '"]').forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    if (lastOpener && lastOpener.focus) lastOpener.focus();
  }
  $$('.drawer').forEach(function (d) {
    d.setAttribute('aria-hidden', 'true');
    var bd = backdropFor(d);
    if (bd) bd.addEventListener('click', function () { closeDrawer(d); });
    $$('[data-drawer-close]', d).forEach(function (b) { b.addEventListener('click', function () { closeDrawer(d); }); });
    d.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); closeDrawer(d); return; }
      if (e.key !== 'Tab') return;
      var items = $$(FOCUSABLE, d).filter(function (el) { return el.offsetParent !== null; });
      if (!items.length) return;
      var first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
    // A link inside the drawer closes it (same-page jumps in the lesson menu).
    $$('a[href]', d).forEach(function (a) { a.addEventListener('click', function () { closeDrawer(d); }); });
  });
  $$('[data-drawer-open]').forEach(function (b) {
    b.setAttribute('aria-expanded', 'false');
    b.addEventListener('click', function () { var d = document.getElementById(b.getAttribute('data-drawer-open')); if (d) openDrawer(d, b); });
  });

  // ---- Tabs (arrow keys, Home, End) ----
  $$('[role="tablist"][data-tabs]').forEach(function (list) {
    var tabs = $$('[role="tab"]', list);
    function select(t, focus) {
      tabs.forEach(function (x) {
        var on = x === t;
        x.setAttribute('aria-selected', String(on));
        x.tabIndex = on ? 0 : -1;
        var p = document.getElementById(x.getAttribute('aria-controls'));
        if (p) p.hidden = !on;
      });
      if (focus) t.focus();
    }
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { select(t, false); });
      t.addEventListener('keydown', function (e) {
        var j = null;
        if (e.key === 'ArrowRight') j = (i + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') j = (i - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') j = 0;
        else if (e.key === 'End') j = tabs.length - 1;
        if (j !== null) { e.preventDefault(); select(tabs[j], true); }
      });
    });
    select(tabs.filter(function (t) { return t.getAttribute('aria-selected') === 'true'; })[0] || tabs[0], false);
  });

  // ---- Toggle chips ----
  $$('[data-chip-toggle]').forEach(function (c) {
    c.addEventListener('click', function () { c.setAttribute('aria-pressed', String(c.getAttribute('aria-pressed') !== 'true')); });
  });

  // ---- Form validation (friendly, plain-English messages) ----
  function messageFor(input) {
    var v = input.validity, label = input.getAttribute('data-label') || 'this';
    if (v.valueMissing) return 'Please type ' + label + '.';
    if (v.typeMismatch && input.type === 'email') return 'That email looks incomplete. Check for the @ and the dot.';
    if (v.patternMismatch) return input.getAttribute('data-pattern-msg') || 'Please check ' + label + '.';
    if (v.tooShort) return 'Please type at least ' + input.minLength + ' characters.';
    return input.validationMessage;
  }
  function check(input, showOk) {
    var field = input.closest('.field');
    var errId = (input.getAttribute('aria-describedby') || '').split(/\s+/).filter(function (id) {
      var el = document.getElementById(id); return el && el.classList.contains('field-error');
    })[0];
    var err = errId && document.getElementById(errId);
    var ok = input.checkValidity();
    if (ok) {
      var wasBad = input.getAttribute('aria-invalid') === 'true';
      input.removeAttribute('aria-invalid');
      if (err) err.textContent = '';
      if (field) field.classList.toggle('is-valid', !!(showOk && wasBad));
    } else {
      input.setAttribute('aria-invalid', 'true');
      if (err) err.textContent = messageFor(input);
      if (field) field.classList.remove('is-valid');
    }
    return ok;
  }
  $$('form[data-validate]').forEach(function (form) {
    var inputs = $$('.input, .select, .textarea', form);
    inputs.forEach(function (i) {
      i.addEventListener('blur', function () { if (i.value || i.getAttribute('aria-invalid')) check(i, true); });
      i.addEventListener('input', function () { if (i.getAttribute('aria-invalid') === 'true') check(i, true); });
    });
    form.addEventListener('submit', function (e) {
      var bad = inputs.filter(function (i) { return !check(i, false); });
      if (bad.length) { e.preventDefault(); bad[0].focus(); return; }
      if (form.hasAttribute('data-demo')) {
        e.preventDefault();
        var btn = form.querySelector('[type=submit]');
        if (btn) { btn.setAttribute('aria-busy', 'true'); setTimeout(function () { btn.removeAttribute('aria-busy'); }, 1200); }
      }
    });
  });
})();
