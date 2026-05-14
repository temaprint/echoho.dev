export class ClipExtractor {
  extractFromPage() {
    const selection = window.getSelection?.();
    const selectedText = (selection?.toString?.() ?? "").trim();

    const title = String(document.title ?? "");
    const sourceUrl = String(location.href ?? "");

    const { links, images } = this.#extractUrlsFromSelection(selection);

    return {
      sourceUrl,
      title,
      selectedText,
      links,
      images,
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

