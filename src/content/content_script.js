class ClipExtractor {
  extractFromPage() {
    const selection = window.getSelection?.();
    const selectedText = (selection?.toString?.() ?? "").trim();

    const title = String(document.title ?? "");
    const sourceUrl = String(location.href ?? "");

    const { links, images } = this.#extractUrlsFromSelection(selection);
    const { images: nearbyImages } = this.#extractNearbyMedia(selection);

    return {
      sourceUrl,
      title,
      selectedText,
      links,
      images: this.#uniq([...(images || []), ...(nearbyImages || [])]).slice(0, 25),
    };
  }

  #extractUrlsFromSelection(selection) {
    const links = [];
    const images = [];
    if (!selection || selection.rangeCount <= 0) return { links, images };

    const range = selection.getRangeAt(0);
    const fragment = range.cloneContents();

    const a = fragment.querySelectorAll?.("a[href]") ?? [];
    for (const el of a) {
      const href = el.getAttribute("href");
      const url = this.#absUrl(href);
      if (url) links.push(url);
    }

    const imgs = fragment.querySelectorAll?.("img[src]") ?? [];
    for (const el of imgs) {
      const src = el.getAttribute("src");
      const url = this.#absUrl(src);
      if (url) images.push(url);
    }

    return {
      links: this.#uniq(links).slice(0, 25),
      images: this.#uniq(images).slice(0, 25),
    };
  }

  #extractNearbyMedia(selection) {
    const images = [];
    if (!selection || selection.rangeCount <= 0) return { images };

    const range = selection.getRangeAt(0);
    const root = range.commonAncestorContainer?.nodeType === 1
      ? range.commonAncestorContainer
      : range.commonAncestorContainer?.parentElement;

    let el = root;
    for (let i = 0; i < 4 && el; i += 1) {
      const imgs = el.querySelectorAll?.("img[src]") ?? [];
      for (const img of imgs) {
        const src = img.getAttribute("src");
        const url = this.#absUrl(src);
        if (url) images.push(url);
      }
      if (images.length) break;
      el = el.parentElement;
    }

    return { images: this.#uniq(images).slice(0, 25) };
  }

  #absUrl(maybeUrl) {
    if (!maybeUrl) return null;
    try {
      return new URL(maybeUrl, location.href).toString();
    } catch {
      return null;
    }
  }

  #uniq(xs) {
    return Array.from(new Set(xs.filter(Boolean)));
  }
}

class ContentScriptController {
  static CLIP_TTL_MS = 10 * 60 * 1000;

  constructor() {
    this.extractor = new ClipExtractor();
    /** @type {{ clip: object; at: number } | null} */
    this._lastNonEmpty = null;
  }

  #rememberIfNonEmpty(clip) {
    if (clip?.selectedText) {
      this._lastNonEmpty = { clip: { ...clip }, at: Date.now() };
    }
  }

  #clipOrCached() {
    const live = this.extractor.extractFromPage();
    this.#rememberIfNonEmpty(live);
    if (live.selectedText) {
      return { ok: true, clip: live, fromCache: false };
    }
    const prev = this._lastNonEmpty;
    const url = String(location.href ?? "");
    if (
      prev &&
      prev.clip &&
      String(prev.clip.sourceUrl) === url &&
      Date.now() - prev.at < ContentScriptController.CLIP_TTL_MS
    ) {
      return { ok: true, clip: { ...prev.clip }, fromCache: true };
    }
    return { ok: true, clip: live, fromCache: false };
  }

  install() {
    const onSel = () => {
      const c = this.extractor.extractFromPage();
      this.#rememberIfNonEmpty(c);
    };
    document.addEventListener("selectionchange", onSel, true);
    document.addEventListener("mouseup", onSel, true);

    chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
      if (!msg || typeof msg !== "object") return;
      if (msg.type === "echoho.getSelectionClip") {
        sendResponse(this.#clipOrCached());
        return true;
      }
    });
  }
}

new ContentScriptController().install();
