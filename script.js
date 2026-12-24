const KEY = "lostFoundItems";
const categories = ["Phone", "Laptop", "ID card", "Keys", "Bag", "Books", "Earphones", "Bottle", "Wallet", "Other"];
const places = ["Library", "Canteen", "Lecture hall 2C", "Computer lab", "Hostel block", "Sports ground", "Parking", "Reception", "Bus stop"];

const grid = document.getElementById("grid");
const countLine = document.getElementById("count");
const emptyLine = document.getElementById("empty");
const searchBox = document.getElementById("search");
const categoryBox = document.getElementById("category");
const placeBox = document.getElementById("place");
const sortBox = document.getElementById("sort");
const postDialog = document.getElementById("postDialog");
const postForm = document.getElementById("postForm");
const detailDialog = document.getElementById("detailDialog");
const detail = document.getElementById("detail");

let items = loadItems();
let type = "all";
let search = "";
let category = "all";
let place = "all";
let sortBy = "newest";

function daysAgo(days) {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString().slice(0, 10);
}

function today() {
  return new Date().toISOString().slice(0, 10);
}

function formatDate(date) {
  return new Date(date + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

function startItems() {
  return [
    {
      id: 1, type: "found", title: "Blue Milton water bottle", category: "Bottle", place: "Canteen", date: daysAgo(1),
      details: "Found on the table next to the juice counter after lunch. Small dent near the base and a sticker on the cap.",
      name: "Rhea Sharma", contact: "rhea.26bcs10118@sst.scaler.com", status: "open", mine: false,
      claims: [{ name: "Nikhil", contact: "98450 11223", message: "Mine, it has a red sticker on the cap.", date: daysAgo(1) }]
    },
    {
      id: 2, type: "lost", title: "Black Casio watch", category: "Other", place: "Sports ground", date: daysAgo(2),
      details: "Lost during the football match on Saturday. The strap is cracked on the left side, the display still works.",
      name: "Karthik Menon", contact: "karthik.26bcs10074@sst.scaler.com", status: "open", mine: false,
      claims: []
    },
    {
      id: 3, type: "found", title: "Student ID card, first year", category: "ID card", place: "Library", date: daysAgo(0),
      details: "Someone left it on the reading table near the window. I gave it to the librarian at the front desk.",
      name: "Imran Sheikh", contact: "90080 45512", status: "open", mine: false,
      claims: []
    },
    {
      id: 4, type: "lost", title: "Grey Wildcraft backpack", category: "Bag", place: "Lecture hall 2C", date: daysAgo(3),
      details: "Left it under the last bench after the maths lecture. Laptop, charger and a red notebook are inside.",
      name: "Sneha Iyer", contact: "sneha.26bcs10101@sst.scaler.com", status: "open", mine: false,
      claims: [{ name: "Aditi", contact: "aditi@example.com", message: "I saw a grey bag near the lab door, ask the lab assistant.", date: daysAgo(2) }]
    },
    {
      id: 5, type: "found", title: "Sony earphones in a white case", category: "Earphones", place: "Computer lab", date: daysAgo(1),
      details: "Found plugged into machine 14 after the Web Dev lab. The cable is slightly frayed near the plug.",
      name: "Vikram Patel", contact: "vikram.26bcs10059@sst.scaler.com", status: "open", mine: false,
      claims: []
    },
    {
      id: 6, type: "found", title: "Scientific calculator", category: "Other", place: "Lecture hall 2C", date: daysAgo(6),
      details: "Casio fx-991 with a name written in white marker on the back. Found it on the desk after the ICP test.",
      name: "Rahul Deshpande", contact: "rahul.26bcs10033@sst.scaler.com", status: "returned", mine: false,
      claims: [
        { name: "Meera", contact: "99020 78451", message: "That is mine, the name on the back is Meera.", date: daysAgo(5) },
        { name: "Sanjay", contact: "sanjay@example.com", message: "I think this is the one from my bench.", date: daysAgo(5) }
      ]
    }
  ];
}

function loadItems() {
  const saved = localStorage.getItem(KEY);
  if (saved) return JSON.parse(saved);
  return startItems();
}

function saveItems() {
  localStorage.setItem(KEY, JSON.stringify(items));
}

function matches(item) {
  if (type === "lost" && item.type !== "lost") return false;
  if (type === "found" && item.type !== "found") return false;
  if (type === "mine" && item.mine !== true) return false;
  if (category !== "all" && item.category !== category) return false;
  if (place !== "all" && item.place !== place) return false;
  if (search !== "") {
    const text = (item.title + " " + item.details + " " + item.place + " " + item.category).toLowerCase();
    if (!text.includes(search)) return false;
  }
  return true;
}

function sorted(list) {
  if (sortBy === "oldest") return list.sort((a, b) => a.date.localeCompare(b.date));
  if (sortBy === "claims") return list.sort((a, b) => b.claims.length - a.claims.length);
  return list.sort((a, b) => b.date.localeCompare(a.date));
}

function claimText(item) {
  if (item.claims.length === 0) return "No claims";
  if (item.claims.length === 1) return "1 claim";
  return item.claims.length + " claims";
}

function cardHTML(item) {
  const typeLabel = item.type === "lost" ? "Lost" : "Found";
  const lastLine = item.status === "returned" ? "Returned" : claimText(item);
  return `
    <article class="card" data-id="${item.id}" tabindex="0">
      <div class="card-top">
        <span class="${item.type}">${typeLabel}</span>
        <span class="category">${item.category}</span>
      </div>
      <h2>${item.title}</h2>
      <p>${item.place}</p>
      <p class="details">${item.details}</p>
      <div class="card-bottom">
        <span>${formatDate(item.date)}</span>
        <span>${lastLine}</span>
      </div>
    </article>`;
}

function claimHTML(claim) {
  return `
    <div class="claim">
      <p>${claim.message}</p>
      <span>${claim.name} · ${claim.contact} · ${formatDate(claim.date)}</span>
    </div>`;
}

function openCount() {
  return items.filter((item) => item.status === "open").length;
}

function claimCount() {
  let total = 0;
  items.forEach((item) => { total = total + item.claims.length; });
  return total;
}

function show() {
  const list = sorted(items.filter(matches));
  grid.innerHTML = list.map(cardHTML).join("");
  emptyLine.hidden = list.length > 0;
  const itemText = list.length === 1 ? "1 item" : list.length + " items";
  countLine.textContent = itemText + " · " + openCount() + " open · " + claimCount() + " claims";
}

function openItem(id) {
  const item = items.find((entry) => entry.id === id);
  const typeLabel = item.type === "lost" ? "Lost" : "Found";
  const status = item.status === "returned" ? "Returned" : "Open";
  const claims = item.claims.length === 0 ? "<p>No claims yet.</p>" : item.claims.map(claimHTML).join("");
  const ownerButtons = item.mine ? `
    <button class="btn-light" data-return="${item.id}">Mark returned</button>
    <button class="btn-light danger" data-delete="${item.id}">Delete</button>` : "";

  detail.innerHTML = `
    <div class="detail-head">
      <h2>${item.title}</h2>
      <button class="btn-light" data-close>Close</button>
    </div>
    <p class="status">${typeLabel} · ${item.category} · ${item.place} · ${formatDate(item.date)} · ${status}</p>
    <p>${item.details}</p>
    <p class="contact">Posted by ${item.name} · ${item.contact}</p>
    <h3>Claims</h3>
    ${claims}
    <form id="claimForm">
      <h3>Claim this item</h3>
      <label>Your name <input id="claimName" required></label>
      <label>Contact <input id="claimContact" required></label>
      <label>Why is it yours? <textarea id="claimMessage" rows="2" required></textarea></label>
      <button class="btn" type="submit">Send claim</button>
    </form>
    <div class="dialog-buttons">${ownerButtons}</div>`;

  detail.querySelector("[data-close]").onclick = () => detailDialog.close();

  detail.querySelector("#claimForm").onsubmit = (event) => {
    event.preventDefault();
    item.claims.push({
      name: document.getElementById("claimName").value,
      contact: document.getElementById("claimContact").value,
      message: document.getElementById("claimMessage").value,
      date: today()
    });
    saveItems();
    show();
    openItem(item.id);
  };

  const returnButton = detail.querySelector("[data-return]");
  if (returnButton) {
    returnButton.onclick = () => {
      item.status = "returned";
      saveItems();
      show();
      openItem(item.id);
    };
  }

  const deleteButton = detail.querySelector("[data-delete]");
  if (deleteButton) {
    deleteButton.onclick = () => {
      if (!confirm("Delete this post?")) return;
      items = items.filter((entry) => entry.id !== item.id);
      saveItems();
      detailDialog.close();
      show();
    };
  }

  detailDialog.showModal();
}

function clearFilters() {
  type = "all";
  search = "";
  category = "all";
  place = "all";
  sortBy = "newest";
  searchBox.value = "";
  categoryBox.value = "all";
  placeBox.value = "all";
  sortBox.value = "newest";
  document.querySelectorAll(".tab").forEach((tab) => tab.classList.remove("active"));
  document.querySelector(".tab").classList.add("active");
}

function handlePost(event) {
  event.preventDefault();
  const newItem = {
    id: Date.now(),
    type: postForm.querySelector('input[name="type"]:checked').value,
    title: document.getElementById("title").value,
    category: document.getElementById("postCategory").value,
    place: document.getElementById("postPlace").value,
    date: document.getElementById("date").value,
    details: document.getElementById("details").value,
    name: document.getElementById("name").value,
    contact: document.getElementById("contact").value,
    status: "open",
    mine: true,
    claims: []
  };
  items.unshift(newItem);
  saveItems();
  postForm.reset();
  document.getElementById("date").value = today();
  postDialog.close();
  clearFilters();
  show();
  openItem(newItem.id);
}

function fillSelect(select, list) {
  list.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  });
}

fillSelect(categoryBox, categories);
fillSelect(placeBox, places);
fillSelect(document.getElementById("postCategory"), categories);
fillSelect(document.getElementById("postPlace"), places);
document.getElementById("date").value = today();

searchBox.oninput = () => {
  search = searchBox.value.toLowerCase().trim();
  show();
};

categoryBox.onchange = () => {
  category = categoryBox.value;
  show();
};

placeBox.onchange = () => {
  place = placeBox.value;
  show();
};

sortBox.onchange = () => {
  sortBy = sortBox.value;
  show();
};

document.querySelectorAll(".tab").forEach((tab) => {
  tab.onclick = () => {
    type = tab.dataset.type;
    document.querySelectorAll(".tab").forEach((other) => other.classList.remove("active"));
    tab.classList.add("active");
    show();
  };
});

document.getElementById("clear").onclick = () => {
  clearFilters();
  show();
};

document.getElementById("openPost").onclick = () => {
  document.getElementById("date").value = today();
  postDialog.showModal();
};

postForm.onsubmit = handlePost;

postDialog.querySelectorAll("[data-close]").forEach((button) => {
  button.onclick = () => postDialog.close();
});

postDialog.onclick = (event) => {
  if (event.target === postDialog) postDialog.close();
};

detailDialog.onclick = (event) => {
  if (event.target === detailDialog) detailDialog.close();
};

grid.onclick = (event) => {
  const card = event.target.closest(".card");
  if (card) openItem(Number(card.dataset.id));
};

grid.onkeydown = (event) => {
  if (event.key !== "Enter") return;
  const card = event.target.closest(".card");
  if (card) openItem(Number(card.dataset.id));
};

show();
