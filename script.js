var STORAGE_KEY = "campusLostFoundBoard";

var categories = ["Phone", "Laptop", "ID card", "Keys", "Bag", "Books", "Earphones", "Bottle", "Wallet", "Accessories", "Other"];
var places = ["Library", "Canteen", "Lecture hall 2C", "Computer lab", "Hostel block", "Sports ground", "Parking", "Reception", "Bus stop"];

var items = [];
var currentType = "all";
var currentSearch = "";
var currentCategory = "all";
var currentPlace = "all";
var currentSort = "newest";

var grid = document.getElementById("itemGrid");
var resultCount = document.getElementById("resultCount");
var emptyState = document.getElementById("emptyState");
var searchInput = document.getElementById("searchInput");
var categoryFilter = document.getElementById("categoryFilter");
var placeFilter = document.getElementById("placeFilter");
var sortSelect = document.getElementById("sortSelect");
var postDialog = document.getElementById("postDialog");
var detailDialog = document.getElementById("detailDialog");
var detailBody = document.getElementById("detailBody");

function daysAgo(days) {
  var date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString().slice(0, 10);
}

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

function formatDate(isoDate) {
  var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var parts = isoDate.split("-");
  var day = Number(parts[2]);
  var month = months[Number(parts[1]) - 1];
  return day + " " + month + " " + parts[0];
}

function seedItems() {
  return [
    {
      id: "item-1001",
      type: "found",
      title: "Blue Milton water bottle",
      category: "Bottle",
      place: "Canteen",
      date: daysAgo(1),
      details: "Found on the table next to the juice counter after lunch. Small dent near the base and a sticker on the cap.",
      name: "Rhea Sharma",
      contact: "rhea.26bcs10118@sst.scaler.com",
      status: "open",
      mine: false,
      claims: [
        { name: "Nikhil", contact: "98450 11223", message: "Mine, it has a red sticker of a cat on the cap.", date: daysAgo(1) }
      ]
    },
    {
      id: "item-1002",
      type: "lost",
      title: "Black Casio watch",
      category: "Accessories",
      place: "Sports ground",
      date: daysAgo(2),
      details: "Lost during the football match on Saturday. The strap is cracked on the left side, the display still works.",
      name: "Karthik Menon",
      contact: "karthik.26bcs10074@sst.scaler.com",
      status: "open",
      mine: false,
      claims: []
    },
    {
      id: "item-1003",
      type: "found",
      title: "Student ID card, first year",
      category: "ID card",
      place: "Library",
      date: daysAgo(0),
      details: "Someone left it on the reading table near the window. I gave it to the librarian at the front desk.",
      name: "Imran Sheikh",
      contact: "90080 45512",
      status: "open",
      mine: false,
      claims: []
    },
    {
      id: "item-1004",
      type: "lost",
      title: "Grey Wildcraft backpack",
      category: "Bag",
      place: "Lecture hall 2C",
      date: daysAgo(3),
      details: "Left it under the last bench after the maths lecture. Laptop, charger and a red notebook are inside.",
      name: "Sneha Iyer",
      contact: "sneha.26bcs10101@sst.scaler.com",
      status: "open",
      mine: false,
      claims: [
        { name: "Aditi", contact: "aditi@example.com", message: "I saw a grey bag near the lab door, ask the lab assistant.", date: daysAgo(2) }
      ]
    },
    {
      id: "item-1005",
      type: "found",
      title: "Sony earphones in a white case",
      category: "Earphones",
      place: "Computer lab",
      date: daysAgo(1),
      details: "Found plugged into machine 14 after the Web Dev lab. Cable is slightly frayed near the plug.",
      name: "Vikram Patel",
      contact: "vikram.26bcs10059@sst.scaler.com",
      status: "open",
      mine: false,
      claims: []
    },
    {
      id: "item-1006",
      type: "lost",
      title: "Room keys with a green tag",
      category: "Keys",
      place: "Hostel block",
      date: daysAgo(4),
      details: "Two keys on a steel ring with a green plastic tag. Probably dropped near the stairs on the second floor.",
      name: "Ananya Rao",
      contact: "88670 30021",
      status: "open",
      mine: false,
      claims: []
    },
    {
      id: "item-1007",
      type: "found",
      title: "Scientific calculator",
      category: "Other",
      place: "Lecture hall 2C",
      date: daysAgo(6),
      details: "Casio fx-991 with a name written in white marker on the back. Found it on the desk after the ICP test.",
      name: "Rahul Deshpande",
      contact: "rahul.26bcs10033@sst.scaler.com",
      status: "returned",
      mine: false,
      claims: [
        { name: "Meera", contact: "99020 78451", message: "That is mine, the name on the back is Meera.", date: daysAgo(5) },
        { name: "Sanjay", contact: "sanjay@example.com", message: "I think this is the one from my bench.", date: daysAgo(5) }
      ]
    },
    {
      id: "item-1008",
      type: "lost",
      title: "Spectacles in a brown case",
      category: "Accessories",
      place: "Bus stop",
      date: daysAgo(2),
      details: "Brown hard case with black frames inside. I think I left them on the 8:40 bus to Electronic City.",
      name: "Tanya Fernandes",
      contact: "tanya.26bcs10091@sst.scaler.com",
      status: "open",
      mine: false,
      claims: []
    },
    {
      id: "item-1009",
      type: "found",
      title: "Notebook with circuit diagrams",
      category: "Books",
      place: "Computer lab",
      date: daysAgo(3),
      details: "Spiral notebook, first page says Digital Logic. Lots of circuit diagrams and a few pages of ICP notes.",
      name: "Imran Sheikh",
      contact: "90080 45512",
      status: "open",
      mine: false,
      claims: []
    }
  ];
}

function loadItems() {
  var saved = localStorage.getItem(STORAGE_KEY);
  if (saved) {
    items = JSON.parse(saved);
  } else {
    items = seedItems();
    saveItems();
  }
}

function saveItems() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
}

function fillSelect(select, list) {
  for (var i = 0; i < list.length; i++) {
    var option = document.createElement("option");
    option.value = list[i];
    option.textContent = list[i];
    select.appendChild(option);
  }
}

function findItem(id) {
  for (var i = 0; i < items.length; i++) {
    if (items[i].id === id) {
      return items[i];
    }
  }
  return null;
}

function countClaims() {
  var total = 0;
  for (var i = 0; i < items.length; i++) {
    total = total + items[i].claims.length;
  }
  return total;
}

function updateCounters() {
  var open = 0;
  var returned = 0;
  for (var i = 0; i < items.length; i++) {
    if (items[i].status === "returned") {
      returned = returned + 1;
    } else {
      open = open + 1;
    }
  }
  document.getElementById("statOpen").textContent = open;
  document.getElementById("statReturned").textContent = returned;
  document.getElementById("statClaims").textContent = countClaims();
}

function matchesFilters(item) {
  if (currentType === "lost" && item.type !== "lost") {
    return false;
  }
  if (currentType === "found" && item.type !== "found") {
    return false;
  }
  if (currentType === "mine" && item.mine !== true) {
    return false;
  }
  if (currentCategory !== "all" && item.category !== currentCategory) {
    return false;
  }
  if (currentPlace !== "all" && item.place !== currentPlace) {
    return false;
  }
  if (currentSearch !== "") {
    var text = item.title + " " + item.details + " " + item.place + " " + item.category;
    if (text.toLowerCase().indexOf(currentSearch) === -1) {
      return false;
    }
  }
  return true;
}

function visibleItems() {
  var list = [];
  for (var i = 0; i < items.length; i++) {
    if (matchesFilters(items[i])) {
      list.push(items[i]);
    }
  }
  list.sort(function (a, b) {
    if (currentSort === "oldest") {
      return a.date.localeCompare(b.date);
    }
    if (currentSort === "claims") {
      return b.claims.length - a.claims.length;
    }
    return b.date.localeCompare(a.date);
  });
  return list;
}

function cardHTML(item) {
  var typeLabel = "Lost";
  var badgeClass = "badge-lost";
  if (item.type === "found") {
    typeLabel = "Found";
    badgeClass = "badge-found";
  }
  var stamp = "";
  if (item.status === "returned") {
    stamp = '<span class="stamp">Returned</span>';
  }
  var claimText = "No claims yet";
  if (item.claims.length === 1) {
    claimText = "1 claim";
  }
  if (item.claims.length > 1) {
    claimText = item.claims.length + " claims";
  }
  return '<article class="card" data-id="' + item.id + '" tabindex="0" role="button" aria-label="Open ' + item.title + '">' +
    stamp +
    '<div class="card-top">' +
      '<span class="badge ' + badgeClass + '">' + typeLabel + '</span>' +
      '<span class="card-category">' + item.category + '</span>' +
    '</div>' +
    '<h3>' + item.title + '</h3>' +
    '<p class="card-place">' + item.place + '</p>' +
    '<p class="card-details">' + item.details + '</p>' +
    '<div class="card-foot">' +
      '<span>' + formatDate(item.date) + '</span>' +
      '<span>' + claimText + '</span>' +
    '</div>' +
  '</article>';
}

function renderBoard() {
  var list = visibleItems();
  var html = "";
  for (var i = 0; i < list.length; i++) {
    html = html + cardHTML(list[i]);
  }
  grid.innerHTML = html;
  if (list.length === 0) {
    emptyState.hidden = false;
  } else {
    emptyState.hidden = true;
  }
  if (list.length === 1) {
    resultCount.textContent = "1 item";
  } else {
    resultCount.textContent = list.length + " items";
  }
  updateCounters();
}

function detailHTML(item) {
  var typeLabel = "Lost item";
  var badgeClass = "badge-lost";
  if (item.type === "found") {
    typeLabel = "Found item";
    badgeClass = "badge-found";
  }

  var claimList = "";
  for (var i = 0; i < item.claims.length; i++) {
    var claim = item.claims[i];
    claimList = claimList +
      '<div class="claim">' +
        '<p>' + claim.message + '</p>' +
        '<small>' + claim.name + ' - ' + claim.contact + ' - ' + formatDate(claim.date) + '</small>' +
      '</div>';
  }
  if (item.claims.length === 0) {
    claimList = '<p class="note-line">No claims yet. If this is yours, be the first.</p>';
  }

  var ownerActions = "";
  if (item.mine === true) {
    ownerActions = '<button class="btn btn-ghost" type="button" data-returned="' + item.id + '">Mark as returned</button>' +
      '<button class="btn btn-danger" type="button" data-delete="' + item.id + '">Delete post</button>';
  }

  var statusText = "Open";
  if (item.status === "returned") {
    statusText = "Returned to the owner";
  }

  return '<div class="detail-head">' +
      '<span class="badge ' + badgeClass + '">' + typeLabel + '</span>' +
      '<h2>' + item.title + '</h2>' +
      '<button class="icon-button" type="button" data-close-detail>Close</button>' +
    '</div>' +
    '<dl class="detail-meta">' +
      '<div><dt>Place</dt><dd>' + item.place + '</dd></div>' +
      '<div><dt>Date</dt><dd>' + formatDate(item.date) + '</dd></div>' +
      '<div><dt>Status</dt><dd>' + statusText + '</dd></div>' +
    '</dl>' +
    '<p class="detail-details">' + item.details + '</p>' +
    '<div class="detail-contact"><span>Posted by</span>' + item.name + '<span>Contact</span>' + item.contact + '</div>' +
    '<div class="claims">' +
      '<h3>Claims</h3>' +
      claimList +
      '<form class="claim-form" id="claimForm">' +
        '<h3>Claim this item</h3>' +
        '<div class="claim-row">' +
          '<label class="field" for="claimName">Your name<input id="claimName" type="text" required></label>' +
          '<label class="field" for="claimContact">Phone or email<input id="claimContact" type="text" required></label>' +
        '</div>' +
        '<label class="field" for="claimMessage">Proof it is yours<textarea id="claimMessage" rows="3" placeholder="Describe a detail only the owner would know." required></textarea></label>' +
        '<p class="form-error" id="claimError" hidden>Add your name, contact and a short proof.</p>' +
        '<button class="btn btn-dark" type="submit">Send claim</button>' +
      '</form>' +
    '</div>' +
    '<div class="detail-actions">' +
      '<button class="btn btn-ghost" type="button" data-close-detail>Back to the board</button>' +
      ownerActions +
    '</div>';
}

function openDetail(id) {
  var item = findItem(id);
  if (item === null) {
    return;
  }
  detailBody.innerHTML = detailHTML(item);

  var closeButtons = detailBody.querySelectorAll("[data-close-detail]");
  for (var i = 0; i < closeButtons.length; i++) {
    closeButtons[i].addEventListener("click", function () {
      detailDialog.close();
    });
  }

  var claimForm = document.getElementById("claimForm");
  claimForm.addEventListener("submit", function (event) {
    saveClaim(event, item);
  });

  var returnedButton = detailBody.querySelector("[data-returned]");
  if (returnedButton !== null) {
    returnedButton.addEventListener("click", function () {
      item.status = "returned";
      saveItems();
      renderBoard();
      openDetail(item.id);
    });
  }

  var deleteButton = detailBody.querySelector("[data-delete]");
  if (deleteButton !== null) {
    deleteButton.addEventListener("click", function () {
      deleteItem(item.id);
    });
  }

  detailDialog.showModal();
}

function saveClaim(event, item) {
  event.preventDefault();
  var name = document.getElementById("claimName").value.trim();
  var contact = document.getElementById("claimContact").value.trim();
  var message = document.getElementById("claimMessage").value.trim();

  if (name === "" || contact === "" || message === "") {
    document.getElementById("claimError").hidden = false;
    return;
  }

  item.claims.push({
    name: name,
    contact: contact,
    message: message,
    date: todayISO()
  });
  saveItems();
  renderBoard();
  openDetail(item.id);
}

function deleteItem(id) {
  var sure = confirm("Delete this post from the board?");
  if (sure === false) {
    return;
  }
  var kept = [];
  for (var i = 0; i < items.length; i++) {
    if (items[i].id !== id) {
      kept.push(items[i]);
    }
  }
  items = kept;
  saveItems();
  detailDialog.close();
  renderBoard();
}

function handlePost(event) {
  event.preventDefault();
  var title = document.getElementById("postTitle").value.trim();
  var category = document.getElementById("postCategory").value;
  var place = document.getElementById("postPlace").value;
  var date = document.getElementById("postDate").value;
  var details = document.getElementById("postDetails").value.trim();
  var name = document.getElementById("postName").value.trim();
  var contact = document.getElementById("postContact").value.trim();
  var error = document.getElementById("postError");

  if (title === "" || date === "" || details === "" || name === "" || contact === "") {
    error.hidden = false;
    return;
  }
  error.hidden = true;

  var typeInput = document.querySelector('input[name="type"]:checked');
  var newItem = {
    id: "item-" + Date.now(),
    type: typeInput.value,
    title: title,
    category: category,
    place: place,
    date: date,
    details: details,
    name: name,
    contact: contact,
    status: "open",
    mine: true,
    claims: []
  };

  items.unshift(newItem);
  saveItems();
  resetFilters();
  document.getElementById("postForm").reset();
  document.getElementById("postDate").value = todayISO();
  postDialog.close();
  renderBoard();
  openDetail(newItem.id);
}

function resetFilters() {
  currentType = "all";
  currentSearch = "";
  currentCategory = "all";
  currentPlace = "all";
  currentSort = "newest";
  searchInput.value = "";
  categoryFilter.value = "all";
  placeFilter.value = "all";
  sortSelect.value = "newest";
  var tabs = document.querySelectorAll(".tab");
  for (var i = 0; i < tabs.length; i++) {
    tabs[i].classList.remove("is-active");
    if (tabs[i].dataset.type === "all") {
      tabs[i].classList.add("is-active");
    }
  }
}

searchInput.addEventListener("input", function () {
  currentSearch = searchInput.value.trim().toLowerCase();
  renderBoard();
});

var tabButtons = document.querySelectorAll(".tab");
for (var t = 0; t < tabButtons.length; t++) {
  tabButtons[t].addEventListener("click", function (event) {
    currentType = event.currentTarget.dataset.type;
    for (var i = 0; i < tabButtons.length; i++) {
      tabButtons[i].classList.remove("is-active");
    }
    event.currentTarget.classList.add("is-active");
    renderBoard();
  });
}

categoryFilter.addEventListener("change", function () {
  currentCategory = categoryFilter.value;
  renderBoard();
});

placeFilter.addEventListener("change", function () {
  currentPlace = placeFilter.value;
  renderBoard();
});

sortSelect.addEventListener("change", function () {
  currentSort = sortSelect.value;
  renderBoard();
});

document.getElementById("clearButton").addEventListener("click", function () {
  resetFilters();
  renderBoard();
});

document.getElementById("openPostButton").addEventListener("click", function () {
  document.getElementById("postDate").value = todayISO();
  postDialog.showModal();
});

document.getElementById("postForm").addEventListener("submit", handlePost);

grid.addEventListener("click", function (event) {
  var card = event.target.closest(".card");
  if (card !== null) {
    openDetail(card.dataset.id);
  }
});

grid.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    var card = event.target.closest(".card");
    if (card !== null) {
      openDetail(card.dataset.id);
    }
  }
});

var closeButtons = document.querySelectorAll("[data-close]");
for (var c = 0; c < closeButtons.length; c++) {
  closeButtons[c].addEventListener("click", function () {
    postDialog.close();
  });
}

postDialog.addEventListener("click", function (event) {
  if (event.target === postDialog) {
    postDialog.close();
  }
});

detailDialog.addEventListener("click", function (event) {
  if (event.target === detailDialog) {
    detailDialog.close();
  }
});

fillSelect(categoryFilter, categories);
fillSelect(placeFilter, places);
fillSelect(document.getElementById("postCategory"), categories);
fillSelect(document.getElementById("postPlace"), places);
document.getElementById("postDate").value = todayISO();

loadItems();
renderBoard();
