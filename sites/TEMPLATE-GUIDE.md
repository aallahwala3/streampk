# PostRang website template: guide

Goal: a new client site in about 2 hours. Plain HTML, no build step. Use `car-lines/` as the template.

## 1. Collect from the client (send as one WhatsApp message)
- Logo file (original, PNG or PDF). If none: cut it from a photo of the signboard.
- 10 to 15 clean photos: shopfront, inside, products or cars. Real photos only. Blur number plates.
- Opening days and times, including any break.
- Phone and WhatsApp number (one they actually answer). Never show dead landlines.
- Address as on Google, and the Google "leave a review" link.
- One line on what they sell, and the year they started if they are proud of it.

## 2. Make the site (about 1 hour)
1. Copy the `car-lines` folder, rename it to the client.
2. Put photos in `images/`: resize to about 1400px wide, JPEG quality about 80, meaningful names.
3. Open `index.html`. Edit the block marked **CLIENT CONFIG** (name, phone, address, hours, rating, image names, colours, alt text).
4. Edit the block marked **STATIC HEAD** at the very top: title, description, share text. These must be edited by hand because WhatsApp and Google read them without running JavaScript.
5. Replace `images/favicon-48.png`, `apple-touch-icon.png`, and `og-share.jpg` (1200x630, logo plus a good photo).
6. Leave anything unconfirmed as `""`. It is hidden, never guessed.

## 2b. Stock list (dealers)
- All cars live in `cars.js`. One block per car. The file explains the fields at the top.
- Empty list = the "Cars available now" section is hidden. Never put placeholder cars live.
- Each car gets an "Ask about this car" WhatsApp button with the car name already typed in.
- Weekly routine (5 minutes): the dealer WhatsApps new cars as photos plus one line (make, model, year, km, price). We save the photo in `images/cars/`, add the block, update `STOCK_UPDATED`, push. Sold cars: set `status: "sold"` or delete.
- Later, only if a client wants to post cars themselves: move the list to a Google Sheet. Not built, not needed yet.

## 3. Preview
- Double-click `index.html`, or run `python3 -m http.server` in the folder and open `localhost:8000`.
- Check on a real phone. Check the Call and WhatsApp buttons.
- Rating: use the real Google numbers and the date you checked them.

## 4. Launch checklist
- Domain in the **client's** name. Set `siteUrl` in the config and make `og:image` a full address.
- Add the site URL to the client's Google Business Profile.
- Paste the real review link into `writeReviewUrl`, and make the QR stand from it.
- Test the link on WhatsApp.

## 5. Deploy
Hosting and domain plan: to be added once current free-plan limits are checked.

## Not needed
Frameworks, CMS, logins, databases, Urdu version, analytics. Add only after clients ask.
