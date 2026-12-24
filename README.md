# Lost and Found

A lost and found board for a college campus. Post something you lost, post something you found, search the board, and send a claim on anything that is yours.

**Live site:** https://aditya2375.github.io/campus-lost-and-found/

## Why I built it

This is my Web Dev II project, problem statement 5: a campus lost and found with search and claims. The brief asked for semantic HTML, responsive CSS and plain JavaScript with DOM work, event listeners, arrays and objects, functions and browser storage. A backend was optional, so I kept everything in the browser. No server, no login, no build step.

## Features

- **Post an item.** Pick lost or found, then fill the item, category, place, date, details and contact. The browser checks that every field is filled before it posts.
- **Board of cards.** Each card shows the type, category, title, place, date and claim count. A returned item says "Returned".
- **Search.** Filters while you type, across the title, details, place and category.
- **Filters and sort.** All, lost, found or my posts; filter by category and place; sort by newest, oldest or most claims.
- **Item details.** Click any card to see the full post, who posted it, the claims on it, and a claim form.
- **Claims.** Send a claim with your name, contact and a reason. Claims appear on the item straight away.
- **My posts.** Items you post are marked as yours. Open one to mark it returned or delete it.
- **Counts.** The line above the board shows how many items are listed, how many are open and how many claims have been made.
- **Saved in the browser.** Items and claims are stored in `localStorage`, so the board survives a reload.
- **Starting board.** The first visit fills the board with six posts so it does not look empty.

## Technologies

- HTML5 with `header`, `main`, `section`, `article`, `form`, `dialog`, `footer`
- CSS grid, flexbox, one media query at 600px, system fonts
- JavaScript with no libraries: DOM queries, template strings, `innerHTML`, event listeners, arrays of objects, `localStorage` and `JSON`

## Files

```
index.html   the page, the filters and the two dialogs
style.css    all the styling
script.js    the data, the rendering and every interaction
```

## Run it

Open `index.html` in a browser.

Or serve it locally:

```
python3 -m http.server 8000
```

and open `http://localhost:8000`.

## How the data is stored

One key in `localStorage` called `lostFoundItems`. It holds an array of items, and every item keeps its own claims:

```js
{
  id: 1,
  type: "found",
  title: "Blue Milton water bottle",
  category: "Bottle",
  place: "Canteen",
  date: "2026-12-23",
  details: "Found on the table next to the juice counter after lunch.",
  name: "Rhea Sharma",
  contact: "rhea.26bcs10118@sst.scaler.com",
  status: "open",
  mine: false,
  claims: [
    { name: "Nikhil", contact: "98450 11223", message: "Mine, it has a red sticker on the cap.", date: "2026-12-23" }
  ]
}
```

`mine` is true only for items posted in this browser. That is what the "My posts" tab and the mark returned and delete buttons use.

## The main functions

| Function | What it does |
| --- | --- |
| `startItems` | The six starting posts |
| `loadItems`, `saveItems` | Read and write `localStorage` |
| `matches` | Decides if one item passes the search and the filters |
| `sorted` | Sorts the filtered list |
| `cardHTML` | Turns one item into card HTML |
| `show` | Puts the cards on the page and updates the counts |
| `openItem` | Opens one item in the dialog and wires its buttons |
| `clearFilters` | Puts the filters back to the start |
| `handlePost` | Reads the post form and adds the item |
| `fillSelect` | Fills a select with the category or place list |

## Known limits

- **One browser, one board.** `localStorage` belongs to the browser, so two people on two laptops see two different boards. Sharing would need a backend.
- **No accounts.** Anyone using this browser can mark their own posts returned or delete them. There is no password, so the app trusts whoever is at the keyboard.
- **Claims are messages, not proof.** The claim form gives the finder something to read. The app does not check identity.
- **No photo upload.** A photo would need a backend, or much more storage than `localStorage` comfortably holds.
- **Text is stored as typed.** Nothing is sent to a server, so nothing is sanitised on the way in.
- **Clearing site data empties the board.** The six starting posts come back, your own posts are gone.

## Licence

MIT
