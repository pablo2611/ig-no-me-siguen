![Who doesn’t follow you back: a Chrome and Edge extension](docs/banner-en.png)

# IG · Not following back

[Español](README.md) · **English**

![Version 3.0.0](https://img.shields.io/badge/version-3.0.0-ff6f5b) ![Manifest V3](https://img.shields.io/badge/Manifest-V3-1d1a21) ![Chrome and Edge](https://img.shields.io/badge/Chrome%20%C2%B7%20Edge-117%2B-1d1a21) ![No dependencies](https://img.shields.io/badge/dependencies-0-12734c)

Find out which Instagram accounts you follow that don’t follow you back. Upload your official data export and compare it on your own computer, or analyze the account open in your browser live.

## Two ways to analyze

| | With your export (recommended) | Live |
|---|---|---|
| **What you need** | The ZIP Instagram gives you | A session open in the browser |
| **Requests to Instagram** | None, unless you ask for photos | Yes, to internal interfaces |
| **Risk of limits** | No, unless you ask for photos | Yes |
| **Data** | From the day of the export | Current |
| **Who unfollowed you** | Yes, by comparing two exports | No |
| **Unfollow from here** | No, it opens each profile | Yes, with pauses and a daily maximum |

<img src="docs/popup-results-en.png" width="390" alt="Live analysis results with sample data">

## What’s included

- **Direct ZIP upload:** drop it without extracting. Separate JSON files work too.
- **Who unfollowed you:** save an analysis and compare it with the next one.
- **Clear groups:** not following back, mutual, only follow you, and deleted accounts.
- **Kept accounts:** star the ones you want to follow anyway. Automatic mode skips them.
- **Profile photos:** thumbnails in the lists and a large view in the best quality Instagram provides. HD is requested only when you open an account.
- **Search and sort:** by name and, with the export, by the date you started following.
- **Export:** searchable HTML report, CSV for spreadsheets, TXT, or copy usernames.
- **Safety brake:** at most 12 accounts in 24 hours, and a 48-hour pause if Instagram shows a warning.
- **Errors with a way out:** each failure explains what happened and offers the next step. Brief network drops are retried automatically.
- **Spanish and English**, with light, dark or automatic themes.

## Installation

1. Select **Code → Download ZIP** and extract it to a folder you intend to keep.
2. Open `chrome://extensions` or `edge://extensions` and turn on **Developer mode**.
3. Select **Load unpacked** and choose the folder containing `manifest.json`.

Need more detail? Follow the [step-by-step guide](docs/install.en.md).

## Privacy

- The extension has no server of its own and does not send your lists to third parties.
- Live analysis is erased when you close the browser. An analysis is saved for comparison only if you ask, and you can delete it.
- “Report a problem” opens a GitHub issue without usernames or lists.

## Before using live mode

It uses Instagram’s internal interfaces, which may change or impose limits, and automation may go against its terms of use. No pause guarantees you will avoid a restriction. This version was tested with simulated responses, not a real account; see the [observed real-world case](docs/real-case.en.md).

## Development

There is no build step and there are no dependencies. Edit the files, reload the extension and run the tests with Node 20 or later:

```sh
npm test
```

| File | Purpose |
|---|---|
| `popup.*` | Extension window |
| `background.js` | Live analysis, pauses and export |
| `local.*`, `local-core.js`, `zip.js` | Export analysis |
| `report.js` | HTML, CSV and TXT reports |
| `i18n.js`, `theme.css` | Shared text, settings and styles |

See [Architecture and troubleshooting](docs/how-it-works.en.md) for more. Do not commit exports, cookies or screenshots containing account data.

---

Independent project, not affiliated with Instagram or Meta. Screenshots use fictional accounts.
