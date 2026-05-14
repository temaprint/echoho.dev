/**
 * Одна «чистая» функция: без import, чтобы передавать в chrome.scripting.executeScript({ func }).
 * Дублирует логику ClipExtractor на странице/iframe.
 */
export function extractSelectionClipInFrame() {
  function absUrl(maybeUrl) {
    if (!maybeUrl) return null;
    try {
      return new URL(maybeUrl, location.href).toString();
    } catch {
      return null;
    }
  }
  function uniq(xs) {
    return Array.from(new Set(xs.filter(Boolean)));
  }
  const selection = window.getSelection?.();
  const selectedText = (selection?.toString?.() ?? "").trim();
  const title = String(document.title ?? "");
  const sourceUrl = String(location.href ?? "");

  const links = [];
  const images = [];
  if (selection && selection.rangeCount > 0) {
    const range = selection.getRangeAt(0);
    const fragment = range.cloneContents();
    const a = fragment.querySelectorAll?.("a[href]") ?? [];
    for (const el of a) {
      const href = el.getAttribute("href");
      const url = absUrl(href);
      if (url) links.push(url);
    }
    const imgs = fragment.querySelectorAll?.("img[src]") ?? [];
    for (const el of imgs) {
      const src = el.getAttribute("src");
      const url = absUrl(src);
      if (url) images.push(url);
    }
    const root = range.commonAncestorContainer?.nodeType === 1
      ? range.commonAncestorContainer
      : range.commonAncestorContainer?.parentElement;
    let el = root;
    for (let i = 0; i < 4 && el; i += 1) {
      const nearby = el.querySelectorAll?.("img[src]") ?? [];
      for (const img of nearby) {
        const src = img.getAttribute("src");
        const url = absUrl(src);
        if (url) images.push(url);
      }
      if (images.length) break;
      el = el.parentElement;
    }
  }

  return {
    sourceUrl,
    title,
    selectedText,
    links: uniq(links).slice(0, 25),
    images: uniq(images).slice(0, 25),
  };
}
