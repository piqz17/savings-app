# Import BPI and BDO transactions from Gmail

The Savings app can read the transaction alert emails BPI and BDO send to your Gmail and turn them into entries. It uses a small Google Apps Script that runs in **your own Google account**, so your emails never go to any other server.

You set this up once, in about 10 minutes. It's easiest on a computer, but it works on a phone with your browser in **Desktop site** mode.

## 1. Create the script
1. Go to https://script.google.com and sign in with the Gmail account that gets your BPI/BDO alerts.
2. Tap **New project**.
3. Delete everything in the editor and paste in the whole of [`Code.gs`](Code.gs).
4. On the line `const SECRET = 'CHANGE-ME';`, replace `CHANGE-ME` with a long random phrase of your own, for example `mango-river-7731-blue`. Keep the quotes.
5. Click **Save** (the disk icon). Name the project `Savings Gmail`.

## 2. Allow Gmail access and test
1. In the function list at the top, choose **testRun**, then click **Run**.
2. Click **Review permissions**, choose your account.
3. Google warns **"Google hasn't verified this app"**. That's expected because it's your own script. Click **Advanced** → **Go to Savings Gmail (unsafe)** → **Allow**.
4. Open **Execution log**. You should see your recent BPI/BDO transactions listed. If the list is empty, see *Troubleshooting*.

## 3. Publish it as a web app
1. Click **Deploy** → **New deployment**.
2. Click the gear next to **Select type** and choose **Web app**.
3. Set **Execute as** to **Me** and **Who has access** to **Anyone**.
4. Click **Deploy** and copy the **Web app URL** (it ends in `/exec`).

"Anyone" means anyone who has both the URL **and** your secret phrase. Don't share either one.

## 4. Connect the app
1. Open the Savings app on your phone and tap **Gmail** next to *Entries*.
2. Paste the Web app URL and type your secret phrase.
3. Tap **Check Gmail**, review the transactions and categories, and tap **Import**.

From then on the app checks Gmail every time you open it and shows **"N new bank transactions – Review"** when there's something new. Nothing is added without your OK. Transactions you untick are not shown again.

## What it reads
- Emails from `bpi.com.ph` and `bdo.com.ph` (including their subdomains) from the period you choose.
- It skips one-time PINs, promos, statements and reminders.
- It takes the peso amount, the merchant or recipient, and the email date. Money received, refunds and cash-ins become **income**. Everything else becomes an **expense**.

## Troubleshooting
- **Nothing found:** open one of your BPI/BDO alert emails, check the sender address and add its domain to `SENDERS` in the script. Then **Deploy → Manage deployments → Edit → Version: New version → Deploy**.
- **Wrong amount, merchant or type:** send the text of a sample alert (with account numbers removed) so the parser can be adjusted.
- **After editing the script** you must deploy a new version (as above) for the app to use the changes.
