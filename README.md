# Savings

A mobile-first savings tracker for Android and the web. Log **income** and **expenses** with categories and see how much you save each month.

## Features
- Income and expense entries with amount, date, category and note. Tap an entry to edit or delete it.
- Built-in categories (Salary, Freelance, Groceries, Rent, Transport, Dining…) plus your own categories with icons.
- Monthly summary: income, expenses, amount saved, saving rate and all-time savings.
- Category breakdown for expenses or income; search and filter; month-by-month browsing.
- Undo after adding, editing or deleting. Currency picker.
- Responsive from 320px phones to tablets and desktop; dark mode; Android back button closes dialogs.

Data is stored on the device only.

## Project layout
- `www/` – the app (plain HTML/CSS/JS, no build step).
- `android/` – native Android project (Capacitor).
- `.github/workflows/android.yml` – builds the APK (and the Play Store bundle once signing secrets exist).

## Install on a Samsung / Android phone
1. Download `app-debug.apk` (from a GitHub Actions run: **Actions → Android build → savings-apk**).
2. Open it on the phone. When asked, allow your browser or My Files to **install unknown apps**.
3. Tap **Install**.

## Build locally
Needs Node 22, JDK 21 and the Android SDK (`ANDROID_HOME`).

```sh
npm ci
npm run apk      # -> android/app/build/outputs/apk/debug/app-debug.apk
```

After changing anything in `www/`, run `npx cap sync android` before building.

## Publish on Google Play
1. Create a Google Play developer account (one-time $25) at play.google.com/console.
2. Create an upload key (keep it safe and backed up; losing it locks you out of updates):
   ```sh
   keytool -genkeypair -v -keystore upload.jks -alias upload -keyalg RSA -keysize 2048 -validity 10000
   ```
3. Add these repository secrets (**Settings → Secrets and variables → Actions**):
   - `ANDROID_KEYSTORE_BASE64` – output of `base64 -w0 upload.jks`
   - `ANDROID_KEYSTORE_PASSWORD`, `ANDROID_KEY_ALIAS` (`upload`), `ANDROID_KEY_PASSWORD`
4. Push or run the workflow; download the **savings-play-store-bundle** artifact (`app-release.aab`).
5. In Play Console: create the app, upload the `.aab` to a testing track, fill in the store listing, content rating, data safety form (no data collected; stored on device) and a privacy policy URL, then promote to production.

Before each new release, increase `versionCode` (and `versionName`) in `android/app/build.gradle`.

The app ID is `com.piqz17.savings`. It can't be changed after the first Play Store upload.
