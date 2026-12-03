/* ====================================================================
   CARS IN STOCK: one entry per car. This is the only file you touch
   to add, change or remove a car. Leave the list empty and the
   "Cars available now" section is hidden (no fake stock, ever).

   How to add a car (about 1 minute):
   1. Save the photo in images/cars/ (about 1200px wide, blur the number plate).
   2. Copy one block below, fill it in, put a comma after the }.
   3. Change stockUpdated to today's date.
   4. When sold: change status to "sold" (shows a SOLD tag), or delete the block.

   Fields: make, model, year, price (number in rupees, or "" for "Ask for price"),
   km (number or ""), transmission ("Manual"/"Automatic"/""), fuel ("Petrol"/""),
   photo (file in images/cars/), note (one short line, optional), status ("available"/"sold").
   ==================================================================== */
const STOCK_UPDATED = "";   // e.g. "1 Dec 2026". Shown to visitors so they know the list is fresh.

const CARS = [
  /* EXAMPLE (copy, edit, delete this comment):
  { make: "Suzuki", model: "Alto VXR", year: 2019, price: 2350000, km: 45000,
    transmission: "Manual", fuel: "Petrol", photo: "images/cars/alto-2019.jpg",
    note: "", status: "available" },
  */
];
