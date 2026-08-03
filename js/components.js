/* Shared standalone-page shell. The source of truth remains index.html until
   header/footer fragments are generated as part of a static build step. */
(function () {
  if (location.pathname.toLowerCase().endsWith('index.html') || location.pathname === '/') return;
  function load() {
    document.documentElement.classList.add('is-loading-shared-layout');
    return fetch('index.html', { cache: 'no-store' }).then(function (response) {
      if (!response.ok) throw new Error('Neuron Technologies shared layout requires a local web server.');
      return response.text();
    }).then(function (source) {
      var documentFromHome = new DOMParser().parseFromString(source, 'text/html');
      var header = documentFromHome.querySelector('.site-header');
      var footer = documentFromHome.querySelector('.site-footer');
      if (!header || !footer) throw new Error('Neuron Technologies shared layout was not found.');
      header.classList.add('shared-production-header');
      var closing = footer.querySelector('.site-footer__closing');
      if (closing) {
        var dividerWrap = closing.parentElement.previousElementSibling;
        closing.parentElement.remove();
        if (dividerWrap && dividerWrap.querySelector('.site-footer__divider')) dividerWrap.remove();
      }
      if (!document.querySelector('link[href="css/components/theme-toggle.css"]')) {
        var themeStyles = document.createElement('link');
        themeStyles.rel = 'stylesheet'; themeStyles.href = 'css/components/theme-toggle.css';
        document.head.appendChild(themeStyles);
      }
      if (!document.querySelector('link[href="css/components/cursor.css"]')) {
        var cursorStyles = document.createElement('link');
        cursorStyles.rel = 'stylesheet'; cursorStyles.href = 'css/components/cursor.css';
        document.head.appendChild(cursorStyles);
      }
      if (!document.querySelector('link[href="css/custom/mobile-premium.css"]')) {
        var mobileCss = document.createElement('link');
        mobileCss.rel = 'stylesheet'; mobileCss.href = 'css/custom/mobile-premium.css';
        document.head.appendChild(mobileCss);
      }
      if (!document.querySelector('link[href="css/custom/dark-mode-enhanced.css"]')) {
        var darkCss = document.createElement('link');
        darkCss.rel = 'stylesheet'; darkCss.href = 'css/custom/dark-mode-enhanced.css';
        document.head.appendChild(darkCss);
      }
      if (!document.querySelector('link[href="css/custom/industry-pages-premium.css"]')) {
        var indCss = document.createElement('link');
        indCss.rel = 'stylesheet'; indCss.href = 'css/custom/industry-pages-premium.css';
        document.head.appendChild(indCss);
      }
      var headerMount = document.getElementById('header') || document.querySelector('.site-header');
      var footerMount = document.getElementById('footer') || document.querySelector('.site-footer');
      if (!headerMount || !footerMount) throw new Error('Neuron Technologies shared layout mounts are missing.');
      headerMount.replaceWith(header);
      footerMount.replaceWith(footer);
      header.querySelectorAll('a[href="#contact"]').forEach(function (link) { link.href = 'contact.html'; });
      if (!document.querySelector('.cursor')) {
        var cursor = document.createElement('div');
        cursor.className = 'cursor';
        cursor.setAttribute('aria-hidden', 'true');
        cursor.innerHTML = '<span class="cursor__dot"></span><span class="cursor__ring"></span>';
        document.body.appendChild(cursor);
      }
      var practicePages = ['generative-ai.html', 'iot.html', 'blockchain.html', 'implementation.html', 'nvidia.html'];
      if (practicePages.indexOf(location.pathname.split('/').pop()) !== -1) {
        var practice = document.createElement('script');
        practice.src = 'js/enterprise-practices-pages.js';
        document.body.appendChild(practice);
      }
      var main = document.createElement('script');
      main.src = 'js/main.js';
      main.defer = true;
      document.body.appendChild(main);
      if (!document.querySelector('script[src="js/effects.js"]')) {
        var effects = document.createElement('script');
        effects.src = 'js/effects.js';
        effects.defer = true;
        document.body.appendChild(effects);
      }
      document.documentElement.classList.remove('is-loading-shared-layout');
      document.dispatchEvent(new CustomEvent('Neuron Technologies:shared-layout-ready'));
    });
  }
  load().catch(function (error) { document.documentElement.classList.remove('is-loading-shared-layout'); console.error(error); });
}());
