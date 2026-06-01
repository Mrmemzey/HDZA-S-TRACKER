# hdza's tracker

A static GitHub Pages-ready Fortnite tracker powered by [Fortnite-API.com](https://fortnite-api.com/).

## What it uses

- AES keys
- Banners and banner colors
- Cosmetics, including BR, new, tracks, instruments, cars, Lego, Lego kits, beans, search, ID search, and lookup by ID
- Creator-code lookup
- BR map and POIs
- News for BR, STW, creative, and combined news
- Playlists and playlist lookup by ID
- Current item shop
- BR player stats by name or account ID

## API key note

Stats endpoints require an `Authorization` API key. GitHub Pages is a static host, so any key hardcoded into the site would be public. This app keeps the key out of source code and stores it only in the visitor's browser local storage after they enter it.

## Deploy to GitHub Pages

1. Push these files to a GitHub repository.
2. Open the repository settings.
3. Go to **Pages**.
4. Set the source to the main branch and root folder.
5. Save, then open the published Pages URL.
