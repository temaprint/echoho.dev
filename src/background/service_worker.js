import { EchohoApiClient } from "../lib/EchohoApiClient.js";
import { ExtensionStorage } from "../lib/ExtensionStorage.js";

export class ServiceWorkerController {
  static MenuIds = class {
    static root = "echoho.menu.root";
    static reply = "echoho.menu.reply";
    static joke = "echoho.menu.joke";
  };

  constructor() {
    this.storage = new ExtensionStorage();
  }

  install() {
    chrome.runtime.onInstalled.addListener(() => {
      void this.#installContextMenus();
    });

    chrome.contextMenus?.onClicked?.addListener((info, tab) => {
      void this.#onContextMenuClick(info, tab);
    });

    chrome.runtime.onMessage.addListener((msg, _sender, sendResponse) => {
      void this.#handleMessage(msg)
        .then((data) => sendResponse({ ok: true, data }))
        .catch((e) => sendResponse({ ok: false, error: String(e?.message ?? e) }));
      return true;
    });
  }

  async #installContextMenus() {
    try {
      await chrome.contextMenus.removeAll();
    } catch {
      // ignore
    }
    chrome.contextMenus.create({
      id: ServiceWorkerController.MenuIds.root,
      title: "Echoho - Помогаем общаться",
      contexts: ["selection", "page"],
    });
    chrome.contextMenus.create({
      id: ServiceWorkerController.MenuIds.reply,
      title: "Ответить",
      contexts: ["selection", "page"],
      parentId: ServiceWorkerController.MenuIds.root,
    });
    chrome.contextMenus.create({
      id: ServiceWorkerController.MenuIds.joke,
      title: "Пошутить",
      contexts: ["selection", "page"],
      parentId: ServiceWorkerController.MenuIds.root,
    });
  }

  async #onContextMenuClick(info, tab) {
    const menuId = String(info?.menuItemId ?? "");
    if (menuId !== ServiceWorkerController.MenuIds.reply && menuId !== ServiceWorkerController.MenuIds.joke) return;

    const action = menuId === ServiceWorkerController.MenuIds.joke ? "joke" : "reply";

    let text = String(info?.selectionText ?? "").trim();
    if (!text && tab?.id) {
      try {
        const resp = await chrome.tabs.sendMessage(tab.id, { type: "echoho.getSelectionClip" });
        const t = String(resp?.clip?.selectedText ?? "").trim();
        if (t) text = t;
      } catch {
        // ignore: no content script / restricted page
      }
    }

    if (text) {
      await this.storage.setString(ExtensionStorage.Keys.pendingAssistantText, text);
      await this.storage.setString(ExtensionStorage.Keys.pendingPopupAction, action);
    } else {
      await this.storage.setString(ExtensionStorage.Keys.pendingPopupAction, action);
    }

    try {
      await chrome.action.openPopup();
    } catch {
      // if popup can't be opened programmatically in this context, user can click the icon
    }
  }

  async #handleMessage(msg) {
    if (!msg || typeof msg !== "object") throw new Error("bad_message");
    if (msg.type === "echoho.clipTransform") {
      const apiKey = await this.storage.getString(ExtensionStorage.Keys.apiKey, "");
      const client = new EchohoApiClient(apiKey);
      return await client.clipTransform(msg.payload);
    }
    if (msg.type === "echoho.clipRefine") {
      const apiKey = await this.storage.getString(ExtensionStorage.Keys.apiKey, "");
      const client = new EchohoApiClient(apiKey);
      return await client.clipRefine(msg.payload);
    }
    if (msg.type === "echoho.foreignAssist") {
      const apiKey = await this.storage.getString(ExtensionStorage.Keys.apiKey, "");
      const client = new EchohoApiClient(apiKey);
      return await client.foreignAssist(msg.payload);
    }
    if (msg.type === "echoho.foreignTranslate") {
      const apiKey = await this.storage.getString(ExtensionStorage.Keys.apiKey, "");
      const client = new EchohoApiClient(apiKey);
      return await client.foreignTranslate(msg.payload);
    }
    if (msg.type === "echoho.foreignReplies") {
      const apiKey = await this.storage.getString(ExtensionStorage.Keys.apiKey, "");
      const client = new EchohoApiClient(apiKey);
      return await client.foreignReplies(msg.payload);
    }
    throw new Error("unknown_message_type");
  }
}

new ServiceWorkerController().install();

