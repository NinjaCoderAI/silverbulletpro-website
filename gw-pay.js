/* Growth Window: send buy buttons to our branded (black and gold) checkout instead of the plain
   Stripe payment link. Same link code and query string; the server falls back to the plain
   link if anything goes wrong. */
(function () {
  var API = 'https://silver-bullet-ai-production.up.railway.app/api/gw/pay/';
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href^="https://buy.stripe.com/"]') : null;
    if (!a || e.defaultPrevented) return;
    try {
      var u = new URL(a.href), code = u.pathname.replace(/^\//, '');
      if (/^[A-Za-z0-9]{10,40}$/.test(code)) a.href = API + code + u.search;
    } catch (err) {}
  }); // bubble phase on document: runs after the page's own click handlers (pixel events), before the browser follows the link
})();
