// Preserve recognised campaign labels on the reading route. No cookies or personal identifiers.
(() => {
  const sources = new Set('bnp shots candido pap cordite csw pasa spw sapics iiasa logistics apm cipfa ifg ada ocp pjpa cgu vikalpa cj ejpp aire math monthly ah rascunho eropa myst pgr ijpa jopp cide ufma uepb energy jibp fort pscmag linkedin newsletter'.split(' '));
  const query = new URLSearchParams(location.search);
  const channel = query.get('utm_source');
  const medium = query.get('utm_medium');
  const incoming = sources.has(channel) && ['email','referral','social'].includes(medium)
    && query.get('utm_campaign') === 'author_20261223';
  const page = location.pathname.split('/').pop().replace(/\.html$/,'') || 'home';
  function decorate(el) {
    if (!el || !el.hasAttribute('href')) return;
    const url = new URL(el.href, location.href);
    const local = url.origin === location.origin && /\.html$/.test(url.pathname);
    const store = url.origin === 'https://payhip.com' && /^\/(b\/[a-zA-Z0-9]+|SovereignDecisionScience)\/?$/.test(url.pathname);
    if (!store && !(incoming && local)) return;
    if (incoming) {
      url.searchParams.set('utm_source',channel);
      url.searchParams.set('utm_medium',medium);
      url.searchParams.set('utm_campaign','author_20261223');
    } else if (store && !url.searchParams.has('utm_source')) {
      url.searchParams.set('utm_source','ricardoferreira.ai');
      url.searchParams.set('utm_medium','referral');
      url.searchParams.set('utm_campaign','public_catalogue');
    }
    if (store && !url.searchParams.has('utm_content')) url.searchParams.set('utm_content',page);
    if (el.href !== url.href) el.href = url.href;
  }
  document.querySelectorAll('a[href]').forEach(decorate);
  document.addEventListener('click', e => decorate(e.target.closest?.('a[href]')), true);
})();
