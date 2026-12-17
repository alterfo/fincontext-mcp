(function () {
  'use strict';

  var KEY = 'aprox_vid';
  var SOURCE_KEY = 'aprox_src';
  var ENDPOINT = '/t';

  function uuid() {
    if (window.crypto && window.crypto.getRandomValues) {
      var b = new Uint8Array(16);
      window.crypto.getRandomValues(b);
      var hex = '';
      for (var i = 0; i < b.length; i += 1) hex += ('0' + b[i].toString(16)).slice(-2);
      return hex;
    }
    return Math.random().toString(36).slice(2) + Date.now().toString(36);
  }

  function visitorId() {
    try {
      var id = window.localStorage.getItem(KEY);
      if (!id) {
        id = uuid();
        window.localStorage.setItem(KEY, id);
      }
      return id.replace(/[^A-Za-z0-9_-]/g, '').slice(0, 64);
    } catch (_err) {
      return '';
    }
  }

  function source() {
    try {
      var params = new URLSearchParams(window.location.search);
      var fromUtm = params.get('utm_source');
      if (fromUtm) {
        fromUtm = fromUtm.slice(0, 60);
        window.sessionStorage.setItem(SOURCE_KEY, fromUtm);
        return fromUtm;
      }
      if (document.referrer) {
        var ref = new URL(document.referrer);
        if (ref.hostname !== window.location.hostname) {
          var host = ref.hostname.slice(0, 60);
          window.sessionStorage.setItem(SOURCE_KEY, host);
          return host;
        }
      }
      return window.sessionStorage.getItem(SOURCE_KEY) || '';
    } catch (_err) {
      return '';
    }
  }

  function send(event) {
    try {
      var payload = JSON.stringify({
        t: event || 'page',
        p: window.location.pathname,
        r: document.referrer ? document.referrer.slice(0, 200) : '',
        s: source(),
        v: visitorId()
      });
      if (navigator.sendBeacon) {
        navigator.sendBeacon(ENDPOINT, new Blob([payload], { type: 'text/plain' }));
      } else {
        fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'text/plain' },
          body: payload,
          keepalive: true
        }).catch(function () {});
      }
    } catch (_err) {}
  }

  window.aproxTrack = send;

  document.addEventListener('click', function (ev) {
    var el = ev.target && ev.target.closest ? ev.target.closest('[data-track]') : null;
    if (el) send(el.getAttribute('data-track'));
  });

  send('page');
})();
