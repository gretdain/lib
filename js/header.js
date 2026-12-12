/* Shared site header. Load as a classic script inside .header-top__container,
   before dropdown.js. data-page preserves the original page-specific menu. */
(function () {
  'use strict';
  const script = document.currentScript;
  const container = script && script.parentElement;
  if (!container || !container.classList.contains('header-top__container') ||
      container.querySelector('.menu')) return;
  const page = script.dataset.page || 'index';
  const siteRoot = new URL('../', script.src);
  const asset = path => new URL(path, siteRoot).href;
  const sections = {
  "eval": "Оценка",
  "anatomy": "Биология",
  "history": "История",
  "faces": "Лица",
  "breeding": "Селекция",
  "books": "Библиотека",
  "vet": "Здоровье"
};
  const pageMenus = {
  "anatomy": [
    "eval",
    "history",
    "faces",
    "breeding",
    "books",
    "vet"
  ],
  "breeding": [
    "eval",
    "anatomy",
    "faces",
    "history",
    "books",
    "vet"
  ],
  "color": [
    "eval",
    "anatomy",
    "faces",
    "breeding",
    "books",
    "vet"
  ],
  "eval": [
    "anatomy",
    "history",
    "faces",
    "breeding",
    "books",
    "vet"
  ],
  "faces": [
    "eval",
    "anatomy",
    "history",
    "breeding",
    "books",
    "vet"
  ],
  "index": [
    "eval",
    "anatomy",
    "history",
    "faces",
    "breeding",
    "books",
    "vet"
  ],
  "vet": [
    "eval",
    "anatomy",
    "faces",
    "history",
    "books",
    "breeding"
  ]
};
  const externalLinks = [
  [
    "Great Dane Gnosis",
    "https://greatdanegnosis.wordpress.com/"
  ],
  [
    "Российский клуб",
    "http://nkp.greatdanes.dog"
  ],
  [
    "Российский портал",
    "https://greatdanes.dog"
  ],
  [
    "Quintessa",
    "https://www.quintessa.net.au/cgi-bin/geneal.pl?gens=5&pattern=dolf&db=Quintess.dbw&op=search"
  ],
  [
    "Danesworld Pedigrees",
    "https://www.danesworld.info/pedigree.php?"
  ],
  [
    "River Rock Pedigrees",
    "https://breedpedigrees.com/pedpoint/pp_search.php"
  ],
  [
    "Ginnie's page",
    "https://www.ginnie.com/greatdanes.htm"
  ],
  [
    "Gesunde-dogge Deutschland",
    "https://gesunde-dogge.de/"
  ],
  [
    "Галлерея Eu Ch 1900-1980",
    "https://gretdain.com/eu-gallery.html"
  ],
  [
    "Time traveller photos",
    "https://gretdain.com/gd-foundation.html"
  ]
];

  function element(tag, attributes, text) {
    const node = document.createElement(tag);
    Object.entries(attributes || {}).forEach(([key, value]) => node.setAttribute(key, value));
    if (text !== undefined) node.textContent = text;
    return node;
  }

  function dropdown(wrapperClass, buttonClass, menuId, buttonLabel, menuLabel, icon, side, items, external) {
    const wrapper = element('div', { class: wrapperClass });
    const button = element('button', {
      type: 'button', class: buttonClass, 'aria-label': buttonLabel,
      'aria-expanded': 'false', 'aria-controls': menuId
    });
    button.append(element('img', { src: icon, alt: '' }));
    const nav = element('nav', { id: menuId, class: 'dropdown-content', 'aria-label': menuLabel });
    nav.style[side] = '1px';
    items.forEach(([label, href]) => {
      const attrs = { href };
      if (external) Object.assign(attrs, { target: '_blank', rel: 'noopener' });
      nav.append(element('a', attrs, label));
    });
    wrapper.append(button, nav);
    return wrapper;
  }

  const menu = (pageMenus[page] || pageMenus.index).map(key => [
    sections[key], (page === 'index' ? '' : asset('index.html')) + '#' + key
  ]);
  const title = element('picture', { class: 'title' });
  title.append(
    element('source', { media: '(max-width: 768px)', srcset: asset('img/title-mobile.svg') }),
    element('img', { src: asset('img/title.svg'), alt: 'Немецкий дог — Deutsche Dogge — Great Dane' })
  );
  script.before(
    dropdown('menu', 'menu-button', 'site-menu', 'Меню', 'Разделы сайта', asset('img/burger.svg'), 'left', menu, false),
    title,
    dropdown('links', 'link-button', 'links-menu', 'Ссылки', 'Внешние ссылки', asset('img/ext_link.svg'), 'right', externalLinks, true)
  );
})();
