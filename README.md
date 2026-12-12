# Savings

A mobile-first savings tracker. Log **income** and **expenses** with categories, and see how much you save each month.

## Features
- Income and expense entries with amount, date, category and note. Tap an entry to edit or delete it.
- Built-in categories (Salary, Freelance, Groceries, Rent, Transport, Dining…) plus your own custom categories with icons.
- Monthly summary: income, expenses, amount saved, saving rate and all-time savings.
- Category breakdown bars for expenses or income.
- Search and filter by type and category; browse month by month.
- Undo after adding, editing or deleting.
- Currency picker.
- Responsive from 320px phones to tablets and desktop. Respects safe areas (notches) and dark mode.
- Installable as an app (PWA): add to home screen on iOS/Android; works offline.

Data is stored on the device in `localStorage`.

## Run
No build step. Serve the folder with any static server, for example:

```sh
npx serve .
```

Then open it on your phone and choose **Add to Home Screen**.
