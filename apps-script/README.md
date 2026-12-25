# Booking form → Gmail (Google Apps Script)

The mentorship form on `/contact` posts each request to `booking.gs`, running in your Google account. The script emails the request to the Gmail that deployed it. It's free, and a personal Gmail account can send about 100 emails a day this way.

## One-time setup (about 10 minutes)

1. Open **https://script.google.com** while signed in as itneshkumar@gmail.com, then click **New project**.
2. Delete the sample code, paste the whole of `booking.gs` in, and click **Save**. Name the project *Mentorship booking form*.
3. Click **Deploy → New deployment**.
   - Next to "Select type", click the gear icon and choose **Web app**.
   - **Execute as:** Me (itneshkumar@gmail.com)
   - **Who has access:** Anyone. The website's visitors aren't signed in to Google, so this is required.
   - Click **Deploy**.
4. Click **Authorize access** and choose your account.
   - Google shows "Google hasn't verified this app", because the script is your own and unpublished. Click **Advanced → Go to Mentorship booking form (unsafe)**, then **Allow**.
   - The only permission it asks for is to send email as you.
5. Copy the **Web app URL**. It looks like `https://script.google.com/macros/s/AKfy…/exec`.
6. Check it's live: open that URL in a browser. It should show `{"success":true,"message":"Booking form endpoint is running."}`.
7. In `nav.js`, paste the URL into `const BOOKING_SCRIPT_URL = '';`, then commit and push.
8. Send yourself one test request from the live Contact page and check your inbox (and spam the first time).

## Changing the script later

After editing `booking.gs`, go to **Deploy → Manage deployments → Edit (pencil) → Version: New version → Deploy**. That keeps the same URL, so the website doesn't need changing.
