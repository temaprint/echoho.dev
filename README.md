# Echoho — Chrome Plugin

> Your secret weapon for sounding native in any language.
> Because Google Translate makes you sound like a robot reading a phrasebook at a customs office.

## What is this?

A Chrome extension that lets you **select any text on any page** and instantly get an AI-powered rewrite — in your tone, in any language. Reply to emails, comments, DMs, and tweets like you actually grew up speaking that language.

No more cringe translations. No more "I hope this message finds you well" when you mean "yo, what's up."

## What it does

1. **Select text** on any webpage — a comment, an email, a post, a passive-aggressive Slack message
2. Click **"Send selection"** in the popup — drafts it into your [Echoho Dashboard](https://echoho.dev/dashboard/chrome)
3. **AI Assistant** — rewrites the selection, translates it, generates reply variants. All native-sounding, culturally adapted, actually funny

## Installation (30 seconds, we timed it)

1. Open `chrome://extensions`
2. Enable **Developer mode** (the toggle in the top-right that makes you feel like a hacker)
3. Click **Load unpacked** and select the `plugin/` folder
4. After updating extension files, hit **Reload** on the extension card

That's it. No npm install, no build step, no existential crisis.

## Setup

- Open the popup via the extension icon, enter your **Extension API key** (get one from the [Echoho Dashboard](https://echoho.dev/dashboard/chrome)) and hit **Save**.
- The API base is hardcoded to `https://echoho.dev`. We're not Netflix, we don't need a config screen for this.

## What gets sent to the server

- `selected_text` — the text you highlighted
- `source_url`, `title` — where you were when you highlighted it
- `links[]` and `images[]` — URLs found inside your selection

That's it. We don't read your browser history, your bookmarks, or your questionable tab collection.

## Part of the Echoho.dev toolkit

This plugin is the main entry point for [Echoho.dev](https://echoho.dev) — a communication & content toolkit that also includes:

- **Fake Chat Generator** — mock Telegram, WhatsApp, X, Tinder, Instagram screenshots
- **Fake AI Chat** — silly ChatGPT / DeepSeek / Grok conversations for memes
- **Fake News** — satirical BBC / CNN / FOX articles (for humor, not misinformation)
- **Post from Link** — paste a URL, get 3 post angles
- **Telegram Bot** — same features, but from your phone

## License

Do whatever you want with it. Seriously. Just don't blame us if your Spanish sarcasm lands too well and starts a diplomatic incident.
