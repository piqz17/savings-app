# Savings

A mobile-friendly web app for tracking **income** and **expenses** by category and seeing how much you save each month.

## Features
- Income and expense entries with amount, date, category and note. Tap an entry to edit or delete it.
- Built-in categories (Salary, Freelance, Groceries, Rent, Transport, Dining…) plus your own categories with icons.
- Monthly summary: income, expenses, amount saved, saving rate and all-time savings.
- Category breakdown, search and filters, month-by-month browsing, undo, currency picker.
- Works from 320px phones to desktop, dark mode, and offline once opened.
- Installable: on Android Chrome or Samsung Internet use **Add to Home screen** / **Install app**.

- **Import from Gmail:** pulls BPI and BDO transaction alerts from your Gmail for review. See [gmail-sync/README.md](gmail-sync/README.md).

Data is saved in the phone's browser (localStorage). It is not synced between devices.

## Run it
No build step. It's plain HTML, CSS and JavaScript.

```sh
python3 -m http.server 8000
```

Then open `http://localhost:8000`. To open it on a phone on the same Wi-Fi, use `http://<your-computer-ip>:8000`. Offline mode and installing need HTTPS (or localhost), so for the phone the best option is hosting it, for example with GitHub Pages.
