let isChinese = false;
const localize = (english, chinese) => isChinese ? chinese : english;
const languageSwitch = document.querySelector('.language-switch');
const translatedText = [...document.querySelectorAll('[data-zh]')].map(element => {
  const hasMarkup = element.children.length > 0;
  return {
    element,
    hasMarkup,
    english: hasMarkup ? element.innerHTML : element.textContent,
    chinese: element.dataset.zh,
  };
});
const translatedAttributes = new Map();
for (const name of ['content', 'aria-label', 'alt', 'lang', 'href', 'srcset', 'src']) {
  for (const element of document.querySelectorAll(`[data-zh-${name}]`)) {
    if (!translatedAttributes.has(element)) translatedAttributes.set(element, new Map());
    translatedAttributes.get(element).set(name, {
      english: element.getAttribute(name),
      chinese: element.getAttribute(`data-zh-${name}`),
    });
  }
}

function originalAttribute(element, name) {
  return translatedAttributes.get(element)?.get(name)?.english ?? element.getAttribute(name);
}

function enableLocalizedFigureFallback(figure) {
  figure.setAttribute('data-localized-fallback', '');
  for (const element of figure.querySelectorAll('[data-zh-src], [data-zh-srcset]')) {
    for (const name of ['src', 'srcset']) {
      const values = translatedAttributes.get(element)?.get(name);
      if (values) element.setAttribute(name, localize(values.english, values.chinese));
    }
  }
}

function updateLanguageLink() {
  const target = new URL(location.href);
  if (isChinese) target.searchParams.set('lang', 'en');
  else target.searchParams.delete('lang');
  languageSwitch.href = target.href;
}

function applyPageLanguage() {
  const chinese = new URLSearchParams(location.search).get('lang') !== 'en';
  if (chinese !== isChinese) {
    isChinese = chinese;
    document.documentElement.lang = localize('en', 'zh-CN');
    languageSwitch.textContent = localize('中文', 'English');
    languageSwitch.lang = languageSwitch.hreflang = localize('zh-CN', 'en');

    for (const {element, hasMarkup, english, chinese} of translatedText) {
      const translation = localize(english, chinese);
      // These translations preserve the emphasis and links authored in index.html.
      if (hasMarkup) element.innerHTML = translation;
      else element.textContent = translation;
    }
    for (const [element, attributes] of translatedAttributes) {
      if (!element.isConnected) continue;
      for (const [name, {english, chinese}] of attributes) {
        const isImageSource = name === 'src' || name === 'srcset';
        // The animated figures carry both languages. Swap image URLs only for static fallbacks.
        if (isImageSource && !element.closest('[data-localized-fallback]')) continue;
        element.setAttribute(name, localize(english, chinese));
      }
    }
    document.dispatchEvent(new Event('awakenlanguagechange'));
  }
  updateLanguageLink();
}

languageSwitch.addEventListener('click', event => {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  history.pushState(null, '', languageSwitch.href);
  applyPageLanguage();
});
window.addEventListener('popstate', applyPageLanguage);
window.addEventListener('hashchange', updateLanguageLink);
applyPageLanguage();
