// Sign-up, login and code pages (WP-auth). No inline scripts: the CSP only trusts our own files.
// All server text is shown with textContent (never innerHTML).
(function () {
  'use strict';
  var $ = function (id) { return document.getElementById(id); };
  var meta = function (n) { var m = document.querySelector('meta[name="' + n + '"]'); return m ? m.getAttribute('content') : ''; };
  var page = document.body.getAttribute('data-page');
  var PRE = meta('pre');
  var params = new URLSearchParams(location.search);
  var NEXT = params.get('next') || 'https://learn.vibecodingph.com/learn/';
  var store = {
    get: function (k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
    set: function (k, v) { try { sessionStorage.setItem(k, v); } catch (e) { /* private mode */ } },
  };

  // ---- Turnstile (human check) ----
  var tsWidget = null, tsToken = '';
  function renderTurnstile(action, cb) {
    var box = $('ts');
    if (!box) return;
    var tries = 0;
    (function go() {
      if (window.turnstile && window.turnstile.render) {
        tsWidget = window.turnstile.render(box, {
          sitekey: meta('ts-key'), action: action, cData: PRE.slice(0, 32), appearance: 'interaction-only',
          callback: function (t) { tsToken = t; box.classList.remove('show'); if (cb) cb(); },
          'before-interactive-callback': function () { box.classList.add('show'); },
          'after-interactive-callback': function () { box.classList.remove('show'); },
          'expired-callback': function () { tsToken = ''; },
          'error-callback': function () { tsToken = ''; showErr("The human check didn't load. Refresh or try another browser."); },
        });
      } else if (tries++ < 100) setTimeout(go, 100);
      else showErr("The human check didn't load. Refresh or try another browser.");
    })();
  }
  function resetTurnstile() { tsToken = ''; try { if (window.turnstile && tsWidget != null) window.turnstile.reset(tsWidget); } catch (e) { /* ignore */ } }
  function waitToken(ms) {
    return new Promise(function (res) {
      var t0 = Date.now();
      (function check() { if (tsToken || Date.now() - t0 > ms) res(tsToken); else setTimeout(check, 100); })();
    });
  }

  // ---- helpers ----
  function showErr(msg) { var e = $('err'); if (e) e.textContent = msg || ''; }
  var SVGNS = 'http://www.w3.org/2000/svg';
  function errIcon() {
    var svg = document.createElementNS(SVGNS, 'svg'), use = document.createElementNS(SVGNS, 'use');
    svg.setAttribute('class', 'icon'); svg.setAttribute('aria-hidden', 'true');
    use.setAttribute('href', '/vibecodingph-learn-preview/static/design/icons.svg#alert-circle');
    svg.appendChild(use);
    return svg;
  }
  function setErrText(el, msg) {
    while (el.firstChild) el.removeChild(el.firstChild);
    if (!msg) return;
    el.appendChild(errIcon());
    var t = document.createElement('span'); t.textContent = msg; el.appendChild(t);
  }
  function clearFieldErrs() {
    var list = document.querySelectorAll('.field-error');
    for (var i = 0; i < list.length; i++) setErrText(list[i], '');
    var bad = document.querySelectorAll('[aria-invalid="true"]');
    for (var j = 0; j < bad.length; j++) bad[j].removeAttribute('aria-invalid');
  }
  function fieldErr(field, msg, noFocus) {
    var el = $(field + '-err'), input = $(field);
    if (el) setErrText(el, msg); else showErr(msg);
    if (input) { input.setAttribute('aria-invalid', 'true'); if (!noFocus) input.focus(); }
  }
  /* Show every problem at once; focus the first one. */
  function allErrs(errs) {
    var order = ['name', 'email', 'phone', 'consent'], first = null;
    order.forEach(function (f) { if (errs[f]) { fieldErr(f, errs[f], true); if (!first) first = f; } });
    if (first && $(first)) $(first).focus();
    return !!first;
  }
  // "Did you mean ana@gmail.com?" — the same list as the server (src/auth/validate.js).
  var COMMON = ['gmail.com', 'yahoo.com', 'ymail.com', 'outlook.com', 'hotmail.com', 'icloud.com', 'live.com', 'yahoo.com.ph', 'outlook.ph'];
  var TLD_FIX = { con: 'com', cmo: 'com', vom: 'com', xom: 'com', comm: 'com', om: 'com', cm: 'com', co: 'com', ocm: 'com' };
  function dist(a, b) {
    if (Math.abs(a.length - b.length) > 2) return 3;
    var d = [], i, j;
    for (i = 0; i <= a.length; i++) { d[i] = [i]; for (j = 1; j <= b.length; j++) d[i][j] = i ? 0 : j; }
    for (i = 1; i <= a.length; i++) for (j = 1; j <= b.length; j++) {
      d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
      if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
    }
    return d[a.length][b.length];
  }
  function suggest(email) {
    var at = email.lastIndexOf('@'); if (at < 1) return null;
    var dom = email.slice(at + 1).toLowerCase(); if (!dom || COMMON.indexOf(dom) >= 0) return null;
    var parts = dom.split('.'), tld = parts[parts.length - 1];
    if (TLD_FIX[tld] && parts.length === 2 && COMMON.indexOf(parts[0] + '.' + TLD_FIX[tld]) >= 0) return email.slice(0, at + 1) + parts[0] + '.' + TLD_FIX[tld];
    var best = null, bd = 3;
    COMMON.forEach(function (c) { var x = dist(dom, c); if (x < bd) { bd = x; best = c; } });
    return bd <= 2 ? email.slice(0, at + 1) + best : null;
  }
  var domainOk = false;
  function showSuggest(sug) {
    var box = $('email-suggest'); if (!box) return;
    while (box.firstChild) box.removeChild(box.firstChild);
    if (!sug) { box.hidden = true; return; }
    box.appendChild(document.createTextNode('Did you mean '));
    var yes = document.createElement('button'); yes.type = 'button'; yes.textContent = sug;
    yes.addEventListener('click', function () { $('email').value = sug; domainOk = false; showSuggest(null); clearFieldErrs(); });
    box.appendChild(yes);
    box.appendChild(document.createTextNode('? '));
    var no = document.createElement('button'); no.type = 'button'; no.textContent = 'No, my email is right';
    no.addEventListener('click', function () { domainOk = true; showSuggest(null); clearFieldErrs(); });
    box.appendChild(no);
    box.hidden = false;
  }
  /* As soon as the person edits a field marked wrong, take the red mark away. */
  function clearOnEdit(field) {
    var input = $(field); if (!input) return;
    var ev = input.type === 'checkbox' ? 'change' : 'input';
    input.addEventListener(ev, function () {
      if (input.getAttribute('aria-invalid') !== 'true') return;
      input.removeAttribute('aria-invalid');
      var el = $(field + '-err'); if (el) setErrText(el, '');
    });
  }
  function post(url, body) {
    return fetch(url, {
      method: 'POST', credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json', 'X-Pre-Token': PRE },
      body: JSON.stringify(body),
    }).then(function (r) {
      return r.json().catch(function () { return {}; }).then(function (j) { return { status: r.status, ok: r.ok, j: j }; });
    });
  }
  function busy(btn, on, label) { btn.disabled = on; if (label) btn.textContent = label; }
  var NET_ERR = 'We could not reach the site. Check your internet, then try again.';

  // ---- sign-up / login ----
  if (page === 'signup' || page === 'login') {
    var other = $('otherlink');
    if (other && params.get('next')) other.href = other.getAttribute('href') + '?next=' + encodeURIComponent(NEXT);
    renderTurnstile(page);
    var form = $('authform'), btn = $('send'), label = btn.textContent;
    ['name', 'email', 'phone', 'consent'].forEach(clearOnEdit);
    $('email').addEventListener('blur', function () { var v = $('email').value.trim(); if (!domainOk) showSuggest(suggest(v)); });
    $('email').addEventListener('input', function () { domainOk = false; });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      clearFieldErrs(); showErr('');
      var email = $('email').value.trim(), errs = {};
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) errs.email = 'Please type a real email, like name@gmail.com.';
      var body = { mode: page, email: email, next: NEXT, domain_ok: domainOk };
      if (page === 'signup') {
        body.name = $('name').value.trim();
        body.phone = $('phone').value.trim();
        body.consent = $('consent').checked;
        body.hp_x7 = $('hp_x7').value;
        body.form_ts = meta('form-ts');
        if (body.name.length < 2) errs.name = 'Please type your full name.';
        if (body.phone && body.phone.replace(/\D/g, '').length < 10) errs.phone = 'Please enter a Philippine mobile number like 0917 123 4567, or leave it empty.';
        if (!body.consent) errs.consent = 'Please tick the box to agree to the terms and privacy notice.';
      }
      if (allErrs(errs)) return;
      busy(btn, true, 'Checking...');
      waitToken(8000).then(function (tok) {
        if (!tok) { busy(btn, false, label); return fieldErr('turnstile', 'Please finish the human check above, then try again.'); }
        body.turnstile = tok;
        busy(btn, true, 'Sending...');
        return post('/api/auth/start', body).then(function (x) {
          busy(btn, false, label);
          if (x.ok) {
            store.set('vcph.sentTo', x.j.sent_to || '');
            store.set('vcph.sentAt', String(Date.now()));
            location.assign('/vibecodingph-learn-preview/verify?next=' + encodeURIComponent(x.j.next || NEXT));
            return;
          }
          resetTurnstile();
          if (x.j.refresh) { showErr(x.j.message); setTimeout(function () { location.reload(); }, 2500); return; }
          if (x.j.errors) allErrs(x.j.errors);
          else if (x.j.field) fieldErr(x.j.field, x.j.message); else showErr(x.j.message || 'Something went wrong. Please try again.');
          if (x.j.suggest) showSuggest(x.j.suggest);
        });
      }).catch(function () { busy(btn, false, label); resetTurnstile(); showErr(NET_ERR); });
    });
  }

  // ---- code page ----
  if (page === 'verify') {
    var sentTo = store.get('vcph.sentTo');
    if (sentTo) $('sentline').textContent = 'We sent a 6-digit code to ' + sentTo + '.';
    var cform = $('codeform'), cbtn = $('send'), code = $('code'), sending = false;
    code.focus();
    function submit() {
      if (sending) return;
      var v = code.value.replace(/\D/g, '');
      showErr('');
      if (v.length !== 6) { showErr('Please type all 6 digits.'); code.focus(); return; }
      sending = true; busy(cbtn, true, 'Checking...');
      post('/api/auth/verify', { code: v, next: NEXT }).then(function (x) {
        sending = false; busy(cbtn, false, 'Continue');
        if (x.ok) {
          var stepBox = $('codestep'), done = $('donestep');
          if (stepBox && done) { stepBox.hidden = true; done.hidden = false; }
          location.replace(x.j.next || NEXT);
          return;
        }
        if (x.j.refresh) { showErr(x.j.message); return; }
        showErr(x.j.message || 'That code is not right.');
        if (x.j.used_up && $('resendbox') && $('resendbox').hidden && Number($('secs').textContent) > 0) $('resendline').textContent = 'You can ask for a new code when the timer ends.';
        code.select();
      }).catch(function () { sending = false; busy(cbtn, false, 'Continue'); showErr(NET_ERR); });
    }
    cform.addEventListener('submit', function (e) { e.preventDefault(); submit(); });
    code.addEventListener('input', function () {
      var v = code.value.replace(/\D/g, '').slice(0, 6);
      if (v !== code.value) code.value = v;
      if (v.length === 6) submit();
    });

    // Resend timer (60 s, the server enforces it too).
    var startAt = Number(store.get('vcph.sentAt') || Date.now());
    var rendered = false;
    function tick() {
      var left = Math.max(0, 60 - Math.floor((Date.now() - startAt) / 1000));
      $('secs').textContent = String(left);
      if (left > 0) { setTimeout(tick, 1000); return; }
      $('resendline').textContent = "Didn't get it? You can ask for a new code.";
      $('resendbox').hidden = false;
      if (!rendered) { rendered = true; renderTurnstile('resend'); }
    }
    tick();
    $('resend').addEventListener('click', function () {
      var rb = $('resend');
      busy(rb, true, 'Sending...');
      waitToken(8000).then(function (tok) {
        if (!tok) { busy(rb, false, 'Send a new code'); showErr('Please finish the human check, then try again.'); return; }
        return post('/api/auth/resend', { turnstile: tok }).then(function (x) {
          busy(rb, false, 'Send a new code');
          resetTurnstile();
          if (x.j.restart) { showErr(x.j.message); return; }
          if (!x.ok) { showErr(x.j.message || 'Something went wrong. Please try again.'); return; }
          startAt = Date.now(); store.set('vcph.sentAt', String(startAt));
          $('resendbox').hidden = true;
          $('resendline').innerHTML = '';
          $('resendline').appendChild(document.createTextNode('We sent a new code. You can ask again in '));
          var sp = document.createElement('span'); sp.id = 'secs'; sp.textContent = '60'; $('resendline').appendChild(sp);
          $('resendline').appendChild(document.createTextNode(' seconds.'));
          tick();
        });
      }).catch(function () { busy(rb, false, 'Send a new code'); showErr(NET_ERR); });
    });
    var so = $('startover');
    if (so && params.get('next')) so.href = '/vibecodingph-learn-preview/login?next=' + encodeURIComponent(NEXT);
  }
})();
