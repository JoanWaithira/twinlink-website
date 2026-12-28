// EN/NL language switch using Google Translate.
// Nothing from Google loads until a visitor picks NL. The choice is kept in Google's own
// functional cookie "googtrans" (/en/nl), which Google's script reads to translate each page.
// Picking EN deletes that cookie and reloads the original English page.

declare global {
  interface Window { gtInit?: () => void; google?: any }
}

const COOKIE = 'googtrans';
export const wantsDutch = () => /(?:^|;\s*)googtrans=\/en\/nl/.test(document.cookie);

function domains() {
  const h = location.hostname;
  const parts = h.split('.');
  const set = new Set<string>(['', h, '.' + h]);
  if (parts.length > 2) set.add('.' + parts.slice(-2).join('.'));
  return [...set];
}

function setCookie(on: boolean) {
  const value = on ? '/en/nl' : '';
  const expires = on ? '' : '; expires=Thu, 01 Jan 1970 00:00:00 GMT';
  for (const d of domains()) {
    document.cookie = `${COOKIE}=${value}; path=/${d ? '; domain=' + d : ''}${expires}; SameSite=Lax`;
  }
}

function loadGoogle() {
  if (document.getElementById('gt-script')) return;
  let holder = document.getElementById('gt-el');
  if (!holder) {
    holder = document.createElement('div');
    holder.id = 'gt-el';
    holder.hidden = true;
    document.body.append(holder);
  }
  window.gtInit = () => {
    new window.google.translate.TranslateElement({ pageLanguage: 'en', includedLanguages: 'nl,en', autoDisplay: false }, 'gt-el');
  };
  const s = document.createElement('script');
  s.id = 'gt-script';
  s.src = 'https://translate.google.com/translate_a/element.js?cb=gtInit';
  s.async = true;
  document.head.append(s);
}

function reflect(lang: 'en' | 'nl') {
  document.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.lang === lang));
  });
}

export function initLanguage() {
  const dutch = wantsDutch();
  reflect(dutch ? 'nl' : 'en');
  if (dutch) loadGoogle();

  document.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach((b) => {
    b.addEventListener('click', () => {
      const lang = b.dataset.lang as 'en' | 'nl';
      if (lang === (wantsDutch() ? 'nl' : 'en')) return;
      if (lang === 'nl') {
        setCookie(true);
        reflect('nl');
        // First switch on this page: load Google and it translates straight away. Otherwise reload.
        if (document.getElementById('gt-script')) location.reload();
        else loadGoogle();
      } else {
        setCookie(false);
        location.reload();
      }
    });
  });
}
