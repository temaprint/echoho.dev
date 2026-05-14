export class ExtensionStorage {
  static Keys = class {
    static apiKey = "echoho.apiKey";
    static lastTargetLang = "echoho.lastTargetLang";
    static lastUserLang = "echoho.lastUserLang";
    static pendingAssistantText = "echoho.pendingAssistantText";
    static pendingPopupAction = "echoho.pendingPopupAction"; // reply | joke | ""
  };

  async getString(key, fallback = "") {
    const out = await chrome.storage.local.get([key]);
    const v = out[key];
    return typeof v === "string" ? v : fallback;
  }

  async setString(key, value) {
    await chrome.storage.local.set({ [key]: String(value ?? "") });
  }
}

