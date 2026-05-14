import { extractSelectionClipInFrame } from "../lib/extractSelectionClipInFrame.js";
import { ExtensionStorage } from "../lib/ExtensionStorage.js";

class PopupI18n {
  /**
   * @param {{ initialLang?: string }} opts
   */
  constructor(opts = {}) {
    this.lang = this.#normLang(opts.initialLang || "ru");
    this.dict = PopupI18n.#buildDict();
  }

  #normLang(l) {
    const s = String(l || "").trim().toLowerCase();
    return s === "en" || s === "es" || s === "ru" ? s : "ru";
  }

  setLang(l) {
    this.lang = this.#normLang(l);
  }

  t(key) {
    const k = String(key || "").trim();
    const pack = this.dict[this.lang] || this.dict.ru;
    return pack[k] ?? this.dict.ru[k] ?? k;
  }

  applyToDocument(root = document) {
    const html = root.documentElement || root.querySelector("html");
    if (html) html.setAttribute("lang", this.lang);

    const textNodes = Array.from(root.querySelectorAll("[data-i18n]"));
    for (const el of textNodes) {
      const key = el.getAttribute("data-i18n");
      if (!key) continue;
      el.textContent = this.t(key);
    }

    const placeholderNodes = Array.from(root.querySelectorAll("[data-i18n-placeholder]"));
    for (const el of placeholderNodes) {
      const key = el.getAttribute("data-i18n-placeholder");
      if (!key) continue;
      el.setAttribute("placeholder", this.t(key));
    }

    const titleNodes = Array.from(root.querySelectorAll("[data-i18n-title]"));
    for (const el of titleNodes) {
      const key = el.getAttribute("data-i18n-title");
      if (!key) continue;
      el.setAttribute("title", this.t(key));
    }

    const ariaNodes = Array.from(root.querySelectorAll("[data-i18n-aria]"));
    for (const el of ariaNodes) {
      const key = el.getAttribute("data-i18n-aria");
      if (!key) continue;
      el.setAttribute("aria-label", this.t(key));
    }
  }

  static #buildDict() {
    return {
      ru: {
        "header.dashboard": "Дашборд",
        "header.dashboardTitle": "Открыть дашборд Echoho",
        "header.dashboardAria": "Открыть дашборд Echoho",

        "uiLang.aria": "Язык интерфейса",
        "uiLang.label": "Язык",
        "uiLang.en": "Язык интерфейса: English",
        "uiLang.es": "Язык интерфейса: Español",
        "uiLang.ru": "Язык интерфейса: Русский",

        "ai.title": "Помощник AI",
        "ai.peerLang": "Язык собеседника",
        "ai.peerLangAuto.title": "Автоопределение языка (EN/ES/RU)",
        "ai.peerLangAuto.aria": "Автоопределение языка собеседника",
        "ai.peerBtn.en.title": "English / английский",
        "ai.peerBtn.en.aria": "Язык собеседника: English",
        "ai.peerBtn.es.title": "Español / испанский",
        "ai.peerBtn.es.aria": "Язык собеседника: Español",
        "ai.peerBtn.ru.title": "Русский",
        "ai.peerBtn.ru.aria": "Язык собеседника: Русский",
        "ai.selectedMessage": "Выделенное сообщение",
        "ai.translateBtn": "Перевести",
        "ai.translationLabel": "На мой язык",
        "ai.tone": "Тон",
        "ai.intentLabel": "Что хочу ответить (RU, мини‑интент)",
        "ai.intentPlaceholder": "согласиться с шуткой; отказ вежливо; договориться на завтра…",
        "ai.repliesBtn": "Сформировать варианты ответа",
        "ai.repliesTitle": "Варианты ответа",

        "tone.natural": "🙂 Нейтив / естественно",
        "tone.polite": "🙏 Вежливо / soft",
        "tone.witty": "😄 С лёгким юмором",
        "tone.direct": "⚡ Коротко / по делу",
        "tone.romantic": "💜 С мягким романтичным вайбом",
        "tone.business": "🧠 По‑деловому",

        "chromePost.title": "Post from Chrome",
        "chromePost.saveTitle": "Сохранить в Post from Chrome",
        "chromePost.saveAria": "Сохранить в Post from Chrome",

        "apiKey.hint": "Ключ из дашборда Echoho. Хранится локально в браузере.",
        "apiKey.saveBtn": "Сохранить",

        "status.autoPeer": "Авто: язык собеседника = {LANG}.",
        "status.cacheUsed": "Подставлено из кэша выделения.",
        "status.fromPage": "Сообщение взято со страницы.",
        "status.translateReady": "Перевод готов (мой язык). Ниже задай тон и интент.",
        "err.copyFailed": "Не удалось скопировать в буфер.",
        "err.keyRequired": "Сначала введи и сохрани Extension API key внизу.",
        "err.keyEnter": "Введи ключ.",
        "ok.keySaved": "Сохранено.",
        "err.intentMin": "В поле «что хочу ответить» минимум 3 символа.",
        "err.needText": "Сначала выдели сообщение (сейчас пусто).",

        "status.repliesReady": "Готово: варианты ответа ниже.",

        "replies.variant": "Вариант {N}",
        "replies.toChat": "В чат (копировать)",
        "replies.copyBtn": "Copy",
        "replies.copyAria": "Скопировать текст для собеседника, вариант {N}",
        "replies.forSelf": "Для себя (смысл)",
        "replies.copied": "Скопировано",
      },
      en: {
        "header.dashboard": "Dashboard",
        "header.dashboardTitle": "Open Echoho dashboard",
        "header.dashboardAria": "Open Echoho dashboard",

        "uiLang.aria": "Interface language",
        "uiLang.label": "Lang",
        "uiLang.en": "Interface language: English",
        "uiLang.es": "Interface language: Español",
        "uiLang.ru": "Interface language: Русский",

        "ai.title": "AI assistant",
        "ai.peerLang": "Peer language",
        "ai.peerLangAuto.title": "Auto-detect language (EN/ES/RU)",
        "ai.peerLangAuto.aria": "Auto-detect peer language",
        "ai.peerBtn.en.title": "English",
        "ai.peerBtn.en.aria": "Peer language: English",
        "ai.peerBtn.es.title": "Español",
        "ai.peerBtn.es.aria": "Peer language: Español",
        "ai.peerBtn.ru.title": "Русский",
        "ai.peerBtn.ru.aria": "Peer language: Русский",
        "ai.selectedMessage": "Selected message",
        "ai.translateBtn": "Translate",
        "ai.translationLabel": "To my language",
        "ai.tone": "Tone",
        "ai.intentLabel": "What I want to say (short intent)",
        "ai.intentPlaceholder": "agree with the joke; decline politely; reschedule for tomorrow…",
        "ai.repliesBtn": "Generate reply options",
        "ai.repliesTitle": "Reply options",

        "tone.natural": "🙂 Native / natural",
        "tone.polite": "🙏 Polite / soft",
        "tone.witty": "😄 Witty",
        "tone.direct": "⚡ Direct / concise",
        "tone.romantic": "💜 Romantic vibe",
        "tone.business": "🧠 Business",

        "chromePost.title": "Post from Chrome",
        "chromePost.saveTitle": "Save to Post from Chrome",
        "chromePost.saveAria": "Save to Post from Chrome",

        "apiKey.hint": "Key from Echoho dashboard. Stored locally in your browser.",
        "apiKey.saveBtn": "Save",

        "status.autoPeer": "Auto: peer language = {LANG}.",
        "status.cacheUsed": "Filled from selection cache.",
        "status.fromPage": "Captured from the page.",
        "status.translateReady": "Translation is ready. Set tone and intent below.",
        "err.copyFailed": "Could not copy to clipboard.",
        "err.keyRequired": "Enter and save Extension API key at the bottom first.",
        "err.keyEnter": "Enter a key.",
        "ok.keySaved": "Saved.",
        "err.intentMin": "Intent field must be at least 3 characters.",
        "err.needText": "Select a message first (currently empty).",

        "status.repliesReady": "Done: reply options are below.",

        "replies.variant": "Option {N}",
        "replies.toChat": "To chat (copy)",
        "replies.copyBtn": "Copy",
        "replies.copyAria": "Copy text for the peer, option {N}",
        "replies.forSelf": "For me (meaning)",
        "replies.copied": "Copied",
      },
      es: {
        "header.dashboard": "Dashboard",
        "header.dashboardTitle": "Abrir dashboard de Echoho",
        "header.dashboardAria": "Abrir dashboard de Echoho",

        "uiLang.aria": "Idioma de la interfaz",
        "uiLang.label": "Idioma",
        "uiLang.en": "Idioma de la interfaz: English",
        "uiLang.es": "Idioma de la interfaz: Español",
        "uiLang.ru": "Idioma de la interfaz: Русский",

        "ai.title": "Asistente AI",
        "ai.peerLang": "Idioma del interlocutor",
        "ai.peerLangAuto.title": "Detectar idioma (EN/ES/RU)",
        "ai.peerLangAuto.aria": "Detectar idioma del interlocutor",
        "ai.peerBtn.en.title": "English",
        "ai.peerBtn.en.aria": "Idioma del interlocutor: English",
        "ai.peerBtn.es.title": "Español",
        "ai.peerBtn.es.aria": "Idioma del interlocutor: Español",
        "ai.peerBtn.ru.title": "Русский",
        "ai.peerBtn.ru.aria": "Idioma del interlocutor: Русский",
        "ai.selectedMessage": "Mensaje seleccionado",
        "ai.translateBtn": "Traducir",
        "ai.translationLabel": "A mi idioma",
        "ai.tone": "Tono",
        "ai.intentLabel": "Lo que quiero decir (intención corta)",
        "ai.intentPlaceholder": "aceptar la broma; rechazar con cortesía; pasar a mañana…",
        "ai.repliesBtn": "Generar respuestas",
        "ai.repliesTitle": "Opciones de respuesta",

        "tone.natural": "🙂 Natural",
        "tone.polite": "🙏 Cortés / soft",
        "tone.witty": "😄 Con humor",
        "tone.direct": "⚡ Directo / breve",
        "tone.romantic": "💜 Romántico",
        "tone.business": "🧠 Negocios",

        "chromePost.title": "Post from Chrome",
        "chromePost.saveTitle": "Guardar en Post from Chrome",
        "chromePost.saveAria": "Guardar en Post from Chrome",

        "apiKey.hint": "Clave del panel de Echoho. Se guarda localmente en el navegador.",
        "apiKey.saveBtn": "Guardar",

        "status.autoPeer": "Auto: idioma del interlocutor = {LANG}.",
        "status.cacheUsed": "Rellenado desde la caché de selección.",
        "status.fromPage": "Capturado desde la página.",
        "status.translateReady": "Traducción lista. Elige tono e intención abajo.",
        "err.copyFailed": "No se pudo copiar al portapapeles.",
        "err.keyRequired": "Primero introduce y guarda la Extension API key abajo.",
        "err.keyEnter": "Introduce la clave.",
        "ok.keySaved": "Guardado.",
        "err.intentMin": "La intención debe tener al menos 3 caracteres.",
        "err.needText": "Primero selecciona un mensaje (ahora está vacío).",

        "status.repliesReady": "Listo: las respuestas están abajo.",

        "replies.variant": "Opción {N}",
        "replies.toChat": "Al chat (copiar)",
        "replies.copyBtn": "Copiar",
        "replies.copyAria": "Copiar texto para el interlocutor, opción {N}",
        "replies.forSelf": "Para mí (sentido)",
        "replies.copied": "Copiado",
      },
    };
  }
}

/** Рендер карточек вариантов ответа (только DOM API, без innerHTML). */
export class ReplyCardsRenderer {
  /**
   * @param {HTMLElement} container
   */
  constructor(container) {
    this.container = container;
  }

  /**
   * @param {string} s
   * @param {boolean} wantsCyrillic — язык собеседника RU
   */
  static #scriptBias(s, wantsCyrillic) {
    const cyr = (s.match(/[\u0400-\u04FF]/g) || []).length;
    const lat = (s.match(/[A-Za-z\u00C0-\u024F]/g) || []).length;
    return wantsCyrillic ? cyr - lat : lat - cyr;
  }

  /**
   * API: original = язык собеседника, translation = мой язык.
   * Если модель перепутала поля — выравниваем по скрипту относительно targetLang.
   */
  static #peerAndUserText(apiOriginal, apiTranslation, targetLang) {
    const a = String(apiOriginal ?? "").trim();
    const b = String(apiTranslation ?? "").trim();
    if (!a && !b) return { peer: "", user: "" };
    if (!a) return { peer: b, user: "" };
    if (!b) return { peer: a, user: "" };
    const peerWantsCyrillic = targetLang === "ru";
    const biasA = ReplyCardsRenderer.#scriptBias(a, peerWantsCyrillic);
    const biasB = ReplyCardsRenderer.#scriptBias(b, peerWantsCyrillic);
    if (biasB > biasA) return { peer: b, user: a };
    return { peer: a, user: b };
  }

  clear() {
    this.container.replaceChildren();
  }

  /**
   * @param {object} data — ответ API с полем replies[]
   * @param {{ targetLang: string; userLang: string; i18n?: PopupI18n }} langCtx
   */
  renderFromApi(data, langCtx) {
    this.clear();
    const tl = String(langCtx?.targetLang || "en").trim() || "en";
    const i18n = langCtx?.i18n;
    const replies = Array.isArray(data?.replies) ? data.replies : [];
    if (!replies.length) {
      const empty = document.createElement("p");
      empty.className = "muted";
      empty.textContent = "—";
      this.container.appendChild(empty);
      return;
    }
    replies.forEach((r, i) => {
      const rawO = String(r?.original ?? "").trim();
      const rawT = String(r?.translation ?? "").trim();
      const { peer, user } = ReplyCardsRenderer.#peerAndUserText(rawO, rawT, tl);
      if (!peer && !user) return;

      const block = document.createElement("article");
      block.className = "reply-block";

      const head = document.createElement("p");
      head.className = "reply-head";
      head.textContent = i18n ? i18n.t("replies.variant").replace("{N}", String(i + 1)) : `Вариант ${i + 1}`;

      const hintPeer = document.createElement("p");
      hintPeer.className = "reply-micro";
      hintPeer.textContent = i18n ? i18n.t("replies.toChat") : "В чат (копировать)";

      const row = document.createElement("div");
      row.className = "reply-row";

      const peerEl = document.createElement("p");
      peerEl.className = "reply-original";
      peerEl.textContent = peer || "—";

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "reply-copy";
      copyBtn.textContent = i18n ? i18n.t("replies.copyBtn") : "Copy";
      copyBtn.setAttribute(
        "aria-label",
        i18n ? i18n.t("replies.copyAria").replace("{N}", String(i + 1)) : `Скопировать текст для собеседника, вариант ${i + 1}`,
      );
      if (peer) {
        copyBtn._echohoPlain = peer;
      } else {
        copyBtn.disabled = true;
      }

      row.appendChild(peerEl);
      row.appendChild(copyBtn);
      block.appendChild(head);
      block.appendChild(hintPeer);
      block.appendChild(row);

      if (user) {
        const hintUser = document.createElement("p");
        hintUser.className = "reply-micro user-hint";
        hintUser.textContent = i18n ? i18n.t("replies.forSelf") : "Для себя (смысл)";
        const userEl = document.createElement("p");
        userEl.className = "reply-translation";
        userEl.textContent = user;
        block.appendChild(hintUser);
        block.appendChild(userEl);
      }

      this.container.appendChild(block);
    });
  }
}

export class PopupController {
  constructor() {
    this.storage = new ExtensionStorage();
    this.state = {
      target_lang: "en",
      user_lang: "ru",
      assistantSource: "",
      translationUser: "",
      peerNatural: "",
      peerLangMode: "auto", // auto | manual
    };
    this.i18n = new PopupI18n({ initialLang: this.state.user_lang });
  }

  install() {
    this.$status = document.getElementById("status");
    this.$btnDashboard = document.getElementById("btnDashboard");
    this.$btnSendPost = document.getElementById("btnSendPost");
    this.$btnCapture = document.getElementById("btnCapture");
    this.$btnTranslate = document.getElementById("btnTranslate");
    this.$btnReplies = document.getElementById("btnReplies");
    this.$assistantSource = document.getElementById("assistantSource");
    this.$translationBlock = document.getElementById("translationBlock");
    this.$repliesBlock = document.getElementById("repliesBlock");
    this.$replyCards = document.getElementById("replyCards");
    this.replyCardsRenderer = new ReplyCardsRenderer(this.$replyCards);
    this.$tone = document.getElementById("tone");
    this.$whatToSay = document.getElementById("whatToSay");
    this.$assistantTranslation = document.getElementById("assistantTranslation");
    this.$assistantNote = document.getElementById("assistantNote");
    this.$btnAutoPeerLang = document.getElementById("btnAutoPeerLang");
    this.$tlangButtons = Array.from(document.querySelectorAll("button[data-tlang]"));
    this.$ulangButtons = Array.from(document.querySelectorAll("button[data-ulang]"));
    this.$apiKey = document.getElementById("apiKey");
    this.$btnSaveKey = document.getElementById("btnSaveKey");
    this.$keyStatus = document.getElementById("keyStatus");

    if (this.$btnDashboard) {
      this.$btnDashboard.addEventListener("click", () => void this.onOpenDashboard());
    }
    this.$btnSendPost.addEventListener("click", () => void this.onSendToPost());
    if (this.$btnCapture) {
      this.$btnCapture.addEventListener("click", () => void this.onCapture());
    }
    this.$btnTranslate.addEventListener("click", () => void this.onTranslate());
    this.$btnReplies.addEventListener("click", () => void this.onReplies());
    this.$btnSaveKey.addEventListener("click", () => void this.onSaveKey());
    this.$btnAutoPeerLang.addEventListener("click", () => void this.onAutoDetectPeerLang());
    this.$replyCards.addEventListener("click", (ev) => {
      const btn = ev.target.closest("button.reply-copy");
      if (!btn || !this.$replyCards.contains(btn) || btn.disabled) return;
      const text = btn._echohoPlain;
      if (typeof text !== "string" || !text) return;
      void this.#onCopyReplyOriginal(btn, text);
    });
    for (const btn of this.$tlangButtons) {
      btn.addEventListener("click", () => {
        this.state.target_lang = String(btn.getAttribute("data-tlang") || "en");
        this.state.peerLangMode = "manual";
        for (const b of this.$tlangButtons) b.classList.toggle("active", b === btn);
        void this.storage.setString(ExtensionStorage.Keys.lastTargetLang, this.state.target_lang);
      });
    }
    for (const btn of this.$ulangButtons) {
      btn.addEventListener("click", () => {
        this.state.user_lang = String(btn.getAttribute("data-ulang") || "ru");
        for (const b of this.$ulangButtons) b.classList.toggle("active", b === btn);
        void this.storage.setString(ExtensionStorage.Keys.lastUserLang, this.state.user_lang);
        this.i18n.setLang(this.state.user_lang);
        this.i18n.applyToDocument(document);
      });
    }

    void this.#loadKey();
    void this.#loadSavedLangs();
    this.i18n.setLang(this.state.user_lang);
    this.i18n.applyToDocument(document);
    void this.refreshAssistantText({ quiet: true });
    void this.#consumePendingPopupAction();
  }

  async onOpenDashboard() {
    try {
      await chrome.tabs.create({ url: "https://echoho.dev/dashboard/chrome" });
    } catch (e) {
      this.setStatus(String(e?.message ?? e), "err");
    }
  }

  async #consumePendingPopupAction() {
    const text = (await this.storage.getString(ExtensionStorage.Keys.pendingAssistantText, "")).trim();
    const action = (await this.storage.getString(ExtensionStorage.Keys.pendingPopupAction, "")).trim();
    if (!text && !action) return;

    // clear first to avoid re-running on errors or reloads
    await this.storage.setString(ExtensionStorage.Keys.pendingAssistantText, "");
    await this.storage.setString(ExtensionStorage.Keys.pendingPopupAction, "");

    if (text) {
      this.setAssistantSource(text);
    }

    if (action === "joke") {
      // best-effort: auto-run replies as a joke
      this.$tone.value = "witty";
      const defaultIntent = this.i18n.lang === "es" ? "Hacer una broma" : this.i18n.lang === "en" ? "Make a joke" : "Пошутить";
      this.$whatToSay.value = defaultIntent;
      try {
        await this.onReplies();
      } catch {
        // onReplies handles status/errors itself
      }
    }
  }

  #detectPeerLang(text) {
    const t = String(text || "").trim();
    if (!t) return "en";
    const cyr = (t.match(/[\u0400-\u04FF]/g) || []).length;
    const lat = (t.match(/[A-Za-z\u00C0-\u024F]/g) || []).length;
    const hasSpanishMarks = /[ñÑáéíóúÁÉÍÓÚüÜ¿¡]/.test(t);
    const looksSpanish =
      hasSpanishMarks ||
      /\b(el|la|los|las|una|un|que|por|para|con|gracias|hola|buenos|buenas|usted|ustedes)\b/i.test(t);
    if (cyr >= Math.max(5, lat * 0.3)) return "ru";
    if (looksSpanish) return "es";
    return "en";
  }

  #applyTargetLang(tl) {
    const lang = tl === "ru" || tl === "es" || tl === "en" ? tl : "en";
    this.state.target_lang = lang;
    for (const b of this.$tlangButtons) b.classList.toggle("active", b.getAttribute("data-tlang") === lang);
    void this.storage.setString(ExtensionStorage.Keys.lastTargetLang, lang);
  }

  async onAutoDetectPeerLang() {
    this.state.peerLangMode = "auto";
    const tl = this.#detectPeerLang(this.state.assistantSource);
    this.#applyTargetLang(tl);
    this.setStatus(this.i18n.t("status.autoPeer").replace("{LANG}", tl.toUpperCase()), "ok");
  }

  async #loadSavedLangs() {
    const t = await this.storage.getString(ExtensionStorage.Keys.lastTargetLang, "");
    const u = await this.storage.getString(ExtensionStorage.Keys.lastUserLang, "");
    if (t === "en" || t === "es" || t === "ru") {
      this.state.target_lang = t;
    }
    if (u === "en" || u === "es" || u === "ru") {
      this.state.user_lang = u;
    }
    for (const b of this.$tlangButtons) {
      b.classList.toggle("active", b.getAttribute("data-tlang") === this.state.target_lang);
    }
    for (const b of this.$ulangButtons) {
      b.classList.toggle("active", b.getAttribute("data-ulang") === this.state.user_lang);
    }
    this.i18n.setLang(this.state.user_lang);
    this.i18n.applyToDocument(document);
  }

  async #loadKey() {
    this.$apiKey.value = await this.storage.getString(ExtensionStorage.Keys.apiKey, "");
  }

  async onSaveKey() {
    this.$keyStatus.textContent = "";
    this.$keyStatus.className = "ok";
    const key = String(this.$apiKey.value || "").trim();
    if (!key) {
      this.$keyStatus.className = "err";
      this.$keyStatus.textContent = this.i18n.t("err.keyEnter");
      return;
    }
    await this.storage.setString(ExtensionStorage.Keys.apiKey, key);
    this.$keyStatus.textContent = this.i18n.t("ok.keySaved");
  }

  setAssistantSource(text) {
    const t = String(text || "").trim();
    this.state.assistantSource = t;
    this.$assistantSource.textContent = t || "—";
    this.state.translationUser = "";
    this.state.peerNatural = "";
    this.$translationBlock.style.display = "none";
    this.$repliesBlock.style.display = "none";
    this.replyCardsRenderer.clear();

    if (t && this.state.peerLangMode === "auto") {
      this.#applyTargetLang(this.#detectPeerLang(t));
    }
  }

  async #onCopyReplyOriginal(btn, text) {
    try {
      await navigator.clipboard.writeText(text);
      const prev = btn.textContent;
      btn.textContent = this.i18n.t("replies.copied");
      setTimeout(() => {
        btn.textContent = prev;
      }, 1600);
    } catch {
      this.setStatus(this.i18n.t("err.copyFailed"), "err");
    }
  }

  async assertConfigured() {
    const key = (await this.storage.getString(ExtensionStorage.Keys.apiKey, "")).trim() || this.$apiKey.value.trim();
    if (!key) throw new Error(this.i18n.t("err.keyRequired"));
    if (!String(this.$apiKey.value || "").trim()) {
      this.$apiKey.value = key;
    }
    return { apiKey: key };
  }

  async getActiveTabId() {
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab?.id) throw new Error("no_active_tab");
    return tab.id;
  }

  async refreshAssistantText(ctx = { quiet: false }) {
    try {
      const tabId = await this.getActiveTabId();
      const clipResp = await this.getClipWithAutoInject(tabId);
      if (!clipResp?.ok) return;
      const clip = clipResp.clip;
      if (clip?.selectedText) {
        if (!this.state.assistantSource.trim()) {
          this.setAssistantSource(clip.selectedText);
        }
        if (!ctx.quiet) {
          this.setStatus(clipResp.fromCache ? this.i18n.t("status.cacheUsed") : this.i18n.t("status.fromPage"), "ok");
        }
      }
    } catch (e) {
      if (!ctx.quiet) this.setStatus(String(e?.message ?? e), "err");
    }
  }

  async onCapture() {
    this.setStatus("");
    this.setBusy(true, { which: "capture" });
    try {
      await this.assertConfigured();
      const tabId = await this.getActiveTabId();
      const clipResp = await this.getClipWithAutoInject(tabId);
      if (!clipResp?.ok) throw new Error("failed_to_get_selection");
      const clip = clipResp.clip;
      if (!clip?.selectedText) {
        throw new Error(
          "Пусто: выдели сообщение на странице, затем снова «Взять выделение» (кэш до 10 мин).",
        );
      }
      this.setAssistantSource(clip.selectedText);
      this.setStatus(clipResp.fromCache ? "Взято из кэша последнего выделения." : "Сообщение подставлено.", "ok");
    } catch (e) {
      this.setStatus(String(e?.message ?? e), "err");
    } finally {
      this.setBusy(false, { which: "capture" });
    }
  }

  requireAssistantText() {
    const t = this.state.assistantSource.trim();
    if (!t) {
      throw new Error(this.i18n.t("err.needText"));
    }
    return t;
  }

  async onTranslate() {
    this.setStatus("");
    this.setBusy(true, { which: "translate" });
    try {
      await this.assertConfigured();
      const text = this.requireAssistantText();
      const payload = {
        selected_text: text,
        target_lang: this.state.target_lang,
        user_lang: this.state.user_lang,
      };
      const resp = await chrome.runtime.sendMessage({ type: "echoho.foreignTranslate", payload });
      if (!resp?.ok) throw new Error(resp?.error || "translate_failed");
      const data = resp.data;
      const userMain = String(data?.translation_in_user_lang ?? "").trim();
      const peerNat = String(data?.peer_natural_in_target ?? "").trim();
      const legacy = String(data?.translation_to_target_lang ?? "").trim();
      this.state.translationUser = userMain || legacy;
      this.state.peerNatural = peerNat || (!userMain ? legacy : "");
      this.$assistantTranslation.textContent = this.state.translationUser || "—";
      this.$translationBlock.style.display = "block";
      const note = String(data?.language_note || "").trim();
      this.$assistantNote.textContent = note ? `заметка: ${note}` : "";
      this.setStatus(this.i18n.t("status.translateReady"), "ok");
    } catch (e) {
      this.setStatus(String(e?.message ?? e), "err");
    } finally {
      this.setBusy(false, { which: "translate" });
    }
  }

  async onReplies() {
    this.setStatus("");
    this.setBusy(true, { which: "replies" });
    try {
      await this.assertConfigured();
      const text = this.requireAssistantText();
      const what = String(this.$whatToSay.value || "").trim();
      if (what.length < 3) throw new Error(this.i18n.t("err.intentMin"));
      const payload = {
        selected_text: text,
        target_lang: this.state.target_lang,
        user_lang: this.state.user_lang,
        tone: String(this.$tone.value || "natural"),
        what_to_say: what,
        translation_to_target_lang: this.state.peerNatural,
        translation_in_user_lang: this.state.translationUser,
      };
      const resp = await chrome.runtime.sendMessage({ type: "echoho.foreignReplies", payload });
      if (!resp?.ok) throw new Error(resp?.error || "replies_failed");
      this.renderRepliesOnly(resp.data, {
        targetLang: this.state.target_lang,
        userLang: this.state.user_lang,
      });
      this.setStatus(this.i18n.t("status.repliesReady"), "ok");
    } catch (e) {
      this.setStatus(String(e?.message ?? e), "err");
    } finally {
      this.setBusy(false, { which: "replies" });
    }
  }

  renderRepliesOnly(data, langCtx) {
    this.$repliesBlock.style.display = "block";
    this.replyCardsRenderer.renderFromApi(data, { ...langCtx, i18n: this.i18n });
  }

  async onSendToPost() {
    this.setStatus("");
    this.setBusy(true, { which: "post" });
    try {
      await this.assertConfigured();
      const tabId = await this.getActiveTabId();
      const clipResp = await this.getClipWithAutoInject(tabId);
      if (!clipResp?.ok) throw new Error("failed_to_get_selection");
      const clip = clipResp.clip;
      if (!clip?.selectedText) {
        throw new Error(
          "empty_selection: выдели текст на странице до открытия окна — или в помощнике «Взять выделение» (кэш 10 мин).",
        );
      }
      const payload = {
        source_url: clip.sourceUrl,
        title: clip.title,
        selected_text: clip.selectedText,
        links: clip.links || [],
        images: clip.images || [],
      };
      const resp = await chrome.runtime.sendMessage({ type: "echoho.clipTransform", payload });
      if (!resp?.ok) throw new Error(resp?.error || "transform_failed");
      this.setStatus("Отправлено: черновик создан (Post from Chrome).", "ok");
    } catch (e) {
      this.setStatus(String(e?.message ?? e), "err");
    } finally {
      this.setBusy(false, { which: "post" });
    }
  }

  /**
   * Сначала `executeScript` по всем фреймам (чат в iframe, напр. LinkedIn).
   * Затем кэш на странице через `sendMessage` в каждый кадр с `frameId`.
   * Потом запасной путь: главный кадр + инжект content script.
   */
  async getClipWithAutoInject(tabId) {
    let rows = [];
    try {
      rows = await chrome.scripting.executeScript({
        target: { tabId, allFrames: true },
        func: extractSelectionClipInFrame,
      });
    } catch {
      rows = [];
    }
    for (const row of rows) {
      if (row.error) continue;
      const clip = row.result;
      if (clip && String(clip.selectedText || "").trim()) {
        return { ok: true, clip, fromCache: false, fromAllFrames: true };
      }
    }
    for (const row of rows) {
      if (row.error || row.frameId === undefined) continue;
      try {
        const resp = await chrome.tabs.sendMessage(
          tabId,
          { type: "echoho.getSelectionClip" },
          { frameId: row.frameId },
        );
        if (resp?.ok && resp.clip && String(resp.clip.selectedText || "").trim()) {
          return { ...resp, fromAllFrames: true };
        }
      } catch {
        /* нет content script (чужой origin) и т.д. */
      }
    }
    try {
      return await chrome.tabs.sendMessage(tabId, { type: "echoho.getSelectionClip" });
    } catch (e) {
      const msg = String(e?.message ?? e);
      if (!msg.includes("Receiving end does not exist")) throw e;
      await chrome.scripting.executeScript({
        target: { tabId },
        files: ["src/content/content_script.js"],
      });
      return await chrome.tabs.sendMessage(tabId, { type: "echoho.getSelectionClip" });
    }
  }

  setBusy(busy, ctx = { which: "post" }) {
    this.$btnSendPost.disabled = false;
    if (this.$btnCapture) this.$btnCapture.disabled = false;
    this.$btnTranslate.disabled = false;
    this.$btnReplies.disabled = false;
    for (const b of this.$tlangButtons) b.disabled = false;
    this.$tone.disabled = false;
    this.$whatToSay.disabled = false;
    this.$apiKey.disabled = false;
    this.$btnSaveKey.disabled = false;

    if (busy) {
      this.$btnSendPost.disabled = true;
      if (this.$btnCapture) this.$btnCapture.disabled = true;
      this.$btnTranslate.disabled = true;
      this.$btnReplies.disabled = true;
      for (const b of this.$tlangButtons) b.disabled = true;
      this.$tone.disabled = true;
      this.$whatToSay.disabled = true;
      if (ctx.which === "post") this.$btnSendPost.disabled = false;
      if (ctx.which === "capture" && this.$btnCapture) this.$btnCapture.disabled = false;
      if (ctx.which === "translate") this.$btnTranslate.disabled = false;
      if (ctx.which === "replies") this.$btnReplies.disabled = false;
    }
  }

  setStatus(text, kind = "err") {
    const t = String(text || "");
    this.$status.className = t ? (kind === "ok" ? "ok" : "err") : "";
    this.$status.textContent = t;
  }
}

new PopupController().install();
