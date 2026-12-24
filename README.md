# Lost & Found - campus board

A noticeboard for a college campus. Pin what you lost, pin what you found, search the board, and claim the things that are yours.

**Live site:** https://aditya2375.github.io/campus-lost-and-found/

## Why this exists

This is my Web Dev II project, problem statement 5: a campus lost and found with search and claims. The brief asked for semantic HTML, responsive CSS and plain JavaScript with real DOM work, event listeners, arrays and objects, functions and browser storage. A backend was optional, so I kept the whole thing in the browser: no server, no login, no build step.

## What it does

- **Post an item.** Pick lost or found, then add the item, category, place, date, details and a contact. The form checks that every field is filled before it posts.
- **Browse the board.** Every post is a card with its type, category, place, date and how many claims it has. Returned items get a stamp.
- **Search.** The search box filters as you type, across the title, details, place and category.
- **Filter and sort.** Filter by type (all, lost, found, my posts), by category and by place. Sort by newest, oldest or most claims. The result count updates with the list.
- **Claim an item.** Open any card and send a claim with your name, contact and a short proof. Claims show up on the item, newest last, so the finder can read them.
- **My posts.** Anything you post is marked as yours. Open it and you can mark it as returned, or delete it.
- **Summary numbers.** Open items, returned items and total claims sit at the top of the page.
- **Everything is saved.** Posts and claims are stored in `localStorage`, so the board survives a reload.
- **Seeded board.** The first visit fills the board with a set of realistic posts so it does not look empty.

## Technologies

- HTML5 with semantic elements: `header`, `main`, `section`, `article`, `form`, `fieldset`, `dialog`, `footer`
- CSS: grid, flexbox, custom properties, one breakpoint at 860px and one at 620px, `:has()` for the selected radio, `prefers-reduced-motion`
- JavaScript: no framework, no libraries. DOM queries, `innerHTML` templates, event listeners with delegation, arrays of objects, `localStorage` and `JSON`
- Fonts: Fraunces and Inter from Google Fonts

## Files

```
index.html    the page: header, hero, toolbar, board, the two dialogs
style.css     all the styling
script.js     the data, the rendering and every interaction
```

## Run it

Open `index.html` in a browser. That is it.

To serve it locally instead:

```
python3 -m http.server 8000
```

then open `http://localhost:8000`.

## How the data is stored

One key in `localStorage` called `campusLostFoundBoard`. It holds an array of items, and each item holds its own claims:

```js
{
  id: "item-1002",
  type: "lost",
  title: "Black Casio watch",
  category: "Accessories",
  place: "Sports ground",
  date: "2026-12-22",
  details: "Lost during the football match on Saturday...",
  name: "Karthik Menon",
  contact: "karthik.26bcs10074@sst.scaler.com",
  status: "open",
  mine: false,
  claims: [
    { name: "Nikhil", contact: "98450 11223", message: "Mine, it has a red sticker on the cap.", date: "2026-12-23" }
  ]
}
```

`mine` is true only for posts made in this browser, which is what the "My posts" tab and the owner buttons use.

## Where things happen in script.js

| Function | What it does |
| --- | --- |
| `seedItems` | The starting board |
| `loadItems` / `saveItems` | Read and write `localStorage` |
| `matchesFilters` | Decides if one item passes the search and filters |
| `visibleItems` | Builds the filtered, sorted array |
| `cardHTML` | Turns one item into card markup |
| `renderBoard` | Puts the cards on the page and updates the counts |
| `detailHTML` | Builds the detail view with the claim form |
| `openDetail` | Opens the dialog and wires its buttons |
| `saveClaim` | Adds a claim to an item |
| `handlePost` | Reads the post form and adds the item |
| `resetFilters` | Puts the toolbar back to its starting state |

## Known limits

- **One browser, one board.** `localStorage` belongs to the browser and the device, so two people on two laptops see two different boards. Sharing would need a backend.
- **No accounts.** Anyone using this browser can mark a post as returned or delete their own posts. There is no password, so the app trusts whoever is at the keyboard.
- **Claims are messages, not proof.** The claim form lets the finder read who is asking and why; the app does not verify identity.
- **No photo upload.** Photos would need either a backend or much more storage than `localStorage` comfortably holds.
- **Text is stored as typed.** There is no sanitising because nothing is ever sent to a server; it all stays in this browser.
- **Clearing site data empties the board.** After that, the seeded posts come back and your own posts are gone.

## License

MIT
