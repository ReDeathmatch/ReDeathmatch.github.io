/* Migrated from mkdocs.yml and docs/overrides/main.html. No analytics on previews. */
if (location.origin === 'https://redeathmatch.github.io') {
  const script = (src) => {
    const node = document.createElement('script');
    node.async = true;
    node.src = src;
    document.head.append(node);
  };
  window.dataLayer ||= [];
  window.gtag ||= function () { window.dataLayer.push(arguments); };
  window.gtag('js', new Date());
  window.gtag('config', 'G-5RGR2LDNKC');
  script('https://www.googletagmanager.com/gtag/js?id=G-5RGR2LDNKC');

  window.ym ||= function () { (window.ym.a ||= []).push(arguments); };
  window.ym.l = Date.now();
  window.ym(96119686, 'init', { clickmap: true, trackLinks: true, accurateTrackBounce: true, webvisor: true });
  script('https://mc.yandex.ru/metrika/tag.js');
}
