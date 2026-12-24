// ---- Edit these details ----
const CONTACT = {
  whatsapp: "+55 11 93031-1773",
  wechat: "jullyjully22",
  email: "pontechinabr.contato@gmail.com"   // leave as "" to hide email on the site
};
// ----------------------------

{
  const $$ = s => [...document.querySelectorAll(s)];
  const TAGS = { pt: "pt-BR", zh: "zh-CN", en: "en" };

  // Portuguese is read from the page itself.
  const pt = {
    "contact.copied": "Copiado",
    "contact.failed": "Selecione o ID para copiar",
    "wa.message": "Olá! Gostaria de saber mais sobre os serviços."
  };
  const get = el => el.tagName === "META" ? el.content : el.textContent;
  const set = (el, v) => { if (el.tagName === "META") el.content = v; else el.textContent = v; };
  $$("[data-i18n]").forEach(el => pt[el.dataset.i18n] = get(el));
  $$("[data-i18n-alt]").forEach(el => pt[el.dataset.i18nAlt] = el.alt);
  const dict = { pt, ...TRANSLATIONS };

  let lang = "pt";
  const t = k => dict[lang][k] ?? pt[k];

  const store = {
    get() { try { return localStorage.getItem("lang"); } catch { return null; } },
    set(v) { try { localStorage.setItem("lang", v); } catch {} }
  };

  function show(next) {
    lang = next;
    document.documentElement.lang = TAGS[lang];
    $$("[data-i18n]").forEach(el => set(el, t(el.dataset.i18n)));
    $$("[data-i18n-alt]").forEach(el => el.alt = t(el.dataset.i18nAlt));
    $$("[data-lang]").forEach(b => b.setAttribute("aria-pressed", b.dataset.lang === lang));
    const number = CONTACT.whatsapp.replace(/\D/g, "");
    $$('[data-link="whatsapp"]').forEach(a => a.href = `https://wa.me/${number}?text=${encodeURIComponent(t("wa.message"))}`);
    // Keeps the language when moving between pages, even where storage is blocked.
    $$('a[href*=".html"]').forEach(a => {
      const [path, hash] = a.getAttribute("href").split("#");
      a.setAttribute("href", `${path.split("?")[0]}?lang=${lang}${hash ? "#" + hash : ""}`);
    });
  }

  $$("[data-show]").forEach(el => el.textContent = CONTACT[el.dataset.show]);
  $$('[data-needs="email"]').forEach(el => el.hidden = !CONTACT.email);
  if (CONTACT.email) {
    $$('[data-link="email"]').forEach(a => a.href = "mailto:" + CONTACT.email);
  }

  $$("[data-lang]").forEach(b => b.addEventListener("click", () => {
    store.set(b.dataset.lang);
    show(b.dataset.lang);
    const url = new URL(location.href);
    url.searchParams.set("lang", lang);
    try { history.replaceState(null, "", url); } catch {}
  }));

  $$("[data-copy]").forEach(b => b.addEventListener("click", async () => {
    const label = b.querySelector("span");
    let key = "contact.copied";
    try { await navigator.clipboard.writeText(CONTACT[b.dataset.copy]); } catch { key = "contact.failed"; }
    label.textContent = t(key);
    setTimeout(() => label.textContent = t("contact.copy"), 2500);
  }));

  // First visit: link's ?lang=, then the saved choice, then the browser's language.
  const browser = (navigator.languages || [navigator.language]).map(l => l.slice(0, 2).toLowerCase()).find(l => dict[l]);
  const first = [new URLSearchParams(location.search).get("lang"), store.get(), browser].find(l => l && Object.hasOwn(dict, l));
  show(first || "pt");
}
