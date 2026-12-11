/* ركن الطلبة gate: everything inside the corner needs a session.
   Logged-out visitors are sent to the corner's login and returned to what they clicked. */
(function () {
  var KEY = 'sb-vjzhmbdkrsanzmedremg-auth-token';
  function hasSession() {
    try { if (localStorage.getItem('hq_adm') === '1' && localStorage.getItem('hq_t')) return true; } catch (e) {}
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return false;
      var s = JSON.parse(raw);
      var exp = s && (s.expires_at || (s.currentSession && s.currentSession.expires_at));
      if (!exp) return true;
      return exp * 1000 > Date.now() + 30000;
    } catch (e) { return false; }
  }
  if (hasSession()) return;
  var ret = location.pathname + location.search;
  location.replace('/students?login=1&return=' + encodeURIComponent(ret));
})();
