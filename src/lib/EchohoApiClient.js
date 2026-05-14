const DEFAULT_API_BASE = "https://echoho.dev";

export class EchohoApiClient {
  /**
   * @param {string} apiKey
   * @param {string} [apiBase] только для тестов; в расширении не задаётся
   */
  constructor(apiKey, apiBase = DEFAULT_API_BASE) {
    this.apiBase = String(apiBase || DEFAULT_API_BASE).replace(/\/$/, "");
    this.apiKey = String(apiKey || "");
  }

  async clipTransform(payload) {
    return await this.#postJson("/api/chrome/clip/transform", payload);
  }

  async clipRefine(payload) {
    return await this.#postJson("/api/chrome/clip/refine", payload);
  }

  async foreignAssist(payload) {
    return await this.#postJson("/api/chrome/assistant/foreign", payload);
  }

  async foreignTranslate(payload) {
    return await this.#postJson("/api/chrome/assistant/translate", payload);
  }

  async foreignReplies(payload) {
    return await this.#postJson("/api/chrome/assistant/replies", payload);
  }

  async #postJson(path, body) {
    if (!this.apiBase) throw new Error("missing_api_base");
    if (!this.apiKey) throw new Error("missing_api_key");

    const res = await fetch(`${this.apiBase}${path}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "X-Echoho-Extension-Key": this.apiKey,
      },
      body: JSON.stringify(body ?? {}),
    });
    const text = await res.text();
    if (!res.ok) throw new Error(text || `HTTP ${res.status}`);
    return JSON.parse(text);
  }
}

export { DEFAULT_API_BASE };
