# Set up syncing with Google Sheets (about 10 minutes, once)

The app lives inside a Google Sheet in your account. You get one link that works on every phone, and every change is saved to the Sheet, so both of you always see the same data. Only the person setting it up needs a Google account.

## 1. Make the Sheet and add the code
1. On a computer, go to **sheets.google.com** and create a blank spreadsheet. Name it *Tenderfoot fitness log*.
2. Click **Extensions → Apps Script**. A code editor opens in a new tab.
3. In the file **Code.gs**, delete what's there and paste in everything from [`apps-script/Code.gs`](apps-script/Code.gs).
4. Click the **+** next to *Files*, choose **HTML**, and name it `Index` (capital I, no `.html` — the editor adds it).
5. Delete what's in the new file and paste in everything from [`index.html`](index.html).
6. Click the **Save** icon (💾).

## 2. Publish it as a web app
1. Click **Deploy → New deployment**.
2. Click the gear next to *Select type* and choose **Web app**.
3. Set **Execute as:** *Me* and **Who has access:** *Anyone*.
4. Click **Deploy**. Google asks you to authorize: pick your account, then **Advanced → Go to … (unsafe) → Allow**. (That warning appears for any script you write yourself; it's your own code, running on your own Sheet.)
5. Copy the **Web app URL** (it ends in `/exec`).

## 3. Put it on both phones
1. Text the URL to your wife and to yourself.
2. Open it in Safari, tap **Share → Add to Home Screen**.

That's it. The footer on the home screen shows "Synced 3:41 PM" when it's connected.

## Good to know
- **Keep the link between the two of you.** Anyone who has it can open and edit the trackers.
- The **Scouts** tab in the Sheet is a readable summary of everyone's results, rebuilt after each change — handy to print or copy. Edits you make *in the Sheet* aren't read back by the app; make changes in the app.
- The **Data** tab is what the app uses. Don't edit or sort it.
- No signal? Keep recording. Changes stay on the phone and are sent the next time the app can reach the Sheet.
- A small grey "This application was created by a Google Apps Script user" bar may show at the top for your wife. That's normal.

## Updating the app later
If the app's code changes: paste the new `index.html` into the `Index` file, save, then **Deploy → Manage deployments → ✏️ Edit → Version: New version → Deploy**. The link stays the same.
