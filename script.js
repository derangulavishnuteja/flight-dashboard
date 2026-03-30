// ================= AIRLINE LOGOS =================
const airlineLogos = {
"Air India": "https://res.cloudinary.com/drvtskvud/image/upload/v1774763567/air_india_logo_atk8ts.jpg",
"IndiGo": "https://res.cloudinary.com/dyu2ept01/image/upload/v1774720196/3_indigo_yilrwh.jpg",
"SpiceJet": "https://res.cloudinary.com/drvtskvud/image/upload/v1774763731/spice_jest_2_mn2tdc.png",
"Vistara": "https://res.cloudinary.com/drvtskvud/image/upload/v1774768091/air-vistara2757_dvqphh.jpg",
"AirAsia": "https://res.cloudinary.com/drvtskvud/image/upload/v1774767774/asia_yzpqwb.webp",
"Emirates": "https://res.cloudinary.com/drvtskvud/image/upload/v1774767045/emrites_ahlgjo.jpg",
"Qatar Airways": "https://res.cloudinary.com/drvtskvud/image/upload/v1774767144/qatar_ovsrjt.png"
};


// ================= HIDE LOADER =================
function hideLoader() {
const loader = document.getElementById("loader");
if (loader) loader.style.display = "none";
}


// ================= CLOCK =================
function updateClock() {
    const now = new Date();

    let hours = now.getHours();
    let minutes = now.getMinutes();
    let seconds = now.getSeconds();
    let ampm = hours >= 12 ? 'PM' : 'AM';

    hours = hours % 12;
    hours = hours ? hours : 12;

    minutes = minutes < 10 ? '0' + minutes : minutes;
    seconds = seconds < 10 ? '0' + seconds : seconds;

    const timeString = `${hours}:${minutes}:${seconds} ${ampm}`;

    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const dateString = now.toLocaleDateString(undefined, options);

    const timeEl = document.getElementById("time");
    const dateEl = document.getElementById("date");

    if (timeEl) timeEl.innerText = timeString;
    if (dateEl) dateEl.innerText = dateString;
}

document.addEventListener("DOMContentLoaded", function () {
    setInterval(updateClock, 1000);
    updateClock();
});


// ================= USER NAME =================
// ================= USER NAME =================
document.addEventListener("DOMContentLoaded", function () {

  const userNameEl = document.getElementById("username");
  const storedName = localStorage.getItem("username");

  if (storedName && userNameEl) {
    userNameEl.innerText = "Welcome, " + storedName;
  }

});

// ================= LOGOUT =================
function logout(){
localStorage.removeItem("username");
window.location.href = "login.html";
}

// ================= GLOBAL ROLE =================
let userRole = "user";
let currentFlight = "";


// ================= LOGIN =================
function login() {

const email = document.getElementById('email').value.trim();
const password = document.getElementById('password').value;


// ✅ SAVE USERNAME
const name = email.split("@")[0];
localStorage.setItem("username", name);

if (!email || !password) {
alert("Enter email and password");
return;
}

auth.signInWithEmailAndPassword(email, password)

.then((userCredential) => {
handleUserRole(userCredential.user.email);
})

.catch(() => {

auth.createUserWithEmailAndPassword(email, password)

.then((userCredential) => {
handleUserRole(userCredential.user.email);
})

.catch((error) => {
alert(error.message);
});

});

}


// ================= LOGOUT =================
function logout() {
auth.signOut().then(() => {
window.location.href = "login.html";
});
}


// ================= HANDLE ROLE =================
function handleUserRole(email) {

const safeEmail = email.toLowerCase().replace(/\./g, ',');

// ✅ ADMIN EMAIL LIST (add yours here)
const adminEmails = [
  "admin@gmail.com"   // 👈 change this
];

db.ref('roles/' + safeEmail).once('value')

.then(snapshot => {

let role = snapshot.val();

// ✅ CHECK ADMIN FIRST
if (adminEmails.includes(email.toLowerCase())) {
  role = "admin";
} 
else if (!role) {
  role = "user";
}

// ✅ SAVE ROLE
db.ref('roles/' + safeEmail).set(role);

userRole = role;

// ✅ UPDATE WELCOME TEXT WITH ROLE
const userNameEl = document.getElementById("username");
const storedName = localStorage.getItem("username");

if (storedName && userNameEl) {
  userNameEl.innerText = `Welcome, ${storedName}`;
}

showMainUI();
loadFlights();

});

}


// ================= SHOW UI =================
function showMainUI() {

const loginContainer = document.querySelector('.login-container');
const table = document.getElementById("flightTable");
const searchBar = document.querySelector(".search-bar");
const adminPanel = document.getElementById("adminPanel");
const actionHeader = document.getElementById("actionHeader");

if (loginContainer) loginContainer.style.display = "none";
if (table) table.style.display = "table";
if (searchBar) searchBar.style.display = "flex";

if (userRole === "admin") {
if (adminPanel) adminPanel.style.display = "flex";
if (actionHeader) actionHeader.style.display = "table-cell";
} 
else {
if (adminPanel) adminPanel.style.display = "none";
if (actionHeader) actionHeader.style.display = "none";
}
// ✅ refresh username after login
const userNameEl = document.getElementById("username");
const storedName = localStorage.getItem("username");

if (storedName && userNameEl) {
  userNameEl.innerText = `Welcome, ${storedName}`;
}

}


// ================= LOAD FLIGHTS =================
function loadFlights() {

const tableBody = document.querySelector("#flightTable tbody");

db.ref('flights').once('value')

.then(snapshot => {

const flights = snapshot.val();

tableBody.innerHTML = "";

if (!flights) {
tableBody.innerHTML = "<tr><td colspan='10'>No flights found ❌</td></tr>";
hideLoader();
updateDashboard();
return;
}

for (let flightNum in flights) {

const f = flights[flightNum];
const logo = airlineLogos[f.flight_name] || "";

let statusClass = "status-ontime";

if (f.status?.toLowerCase().includes("delayed"))
statusClass = "status-delayed";

if (f.status?.toLowerCase().includes("cancelled"))
statusClass = "status-cancelled";

let row = `
<tr>
<td>${flightNum}</td>

<td>
<div class="airline-cell">
<img src="${logo}" class="airline-logo">
<span>${f.flight_name || 'N/A'}</span>
</div>
</td>

<td>${f.origin || 'N/A'}</td>
<td>${f.destination || 'N/A'}</td>
<td>${f.departure_time || 'N/A'}</td>
<td>${f.arrival_time || 'N/A'}</td>

<td class="${statusClass}">
${f.status || 'On Time'}
</td>

<!-- ✅ NEW GATE COLUMN -->
<td class="gate">${f.gate || 'N/A'}</td>
`;

if (userRole === "admin") {

row += `
<td>
<button onclick="editFlight('${flightNum}')">Edit</button>
<button onclick="deleteFlight('${flightNum}')">Delete</button>
</td>
`;

}

row += `
<td>${f.date || 'N/A'}</td>
</tr>
`;

tableBody.innerHTML += row;
}

hideLoader();
updateDashboard();

})
.catch(error => {
console.error(error);
alert("Database error ❌");
hideLoader();
});

}


// ================= DASHBOARD =================
function updateDashboard() {

const rows = document.querySelectorAll("#flightTable tbody tr");

let total = 0;
let onTime = 0;
let delayed = 0;
let cancelled = 0;

rows.forEach(row => {

if (row.style.display === "none") return;

const statusCell = row.querySelector("td:nth-child(7)");
if (!statusCell) return;

const status = statusCell.innerText.toLowerCase();

total++;

if (status.includes("on time")) onTime++;
else if (status.includes("delayed")) delayed++;
else if (status.includes("cancelled")) cancelled++;

});

document.getElementById("totalFlights").innerText = total;
document.getElementById("onTime").innerText = onTime;
document.getElementById("delayed").innerText = delayed;
document.getElementById("cancelled").innerText = cancelled;

}


// ================= SEARCH =================
function searchFlight() {

const input = document.getElementById("flightNumber").value.toUpperCase();
const rows = document.querySelectorAll("#flightTable tbody tr");

let found = false;

rows.forEach(row => {

const flight = row.children[0].innerText.toUpperCase();

if (flight.includes(input)) {
row.style.display = "";
found = true;
} else {
row.style.display = "none";
}

});

if (!found) alert("Flight not found ❌");

updateDashboard();

}


// ================= RESET =================
function resetTable() {

const rows = document.querySelectorAll("#flightTable tbody tr");

rows.forEach(row => row.style.display = "");

document.getElementById("flightNumber").value = "";

updateDashboard();

}


// ================= ADMIN =================
function addFlight() {

if (userRole !== "admin") return alert("Admin only ❌");

const flightNum = prompt("Flight Number:");

db.ref('flights/' + flightNum).set({

flight_name: prompt("Flight Name"),
origin: prompt("From"),
destination: prompt("To"),
departure_time: prompt("Departure"),
arrival_time: prompt("Arrival"),
date: prompt("Date (YYYY-MM-DD)"),
status: prompt("Status") || "On Time",

// ✅ NEW GATE INPUT
gate: prompt("Gate (Ex: T1-A5)") || "N/A"

});

loadFlights();

}


// ================= EDIT =================
function editFlight(flightNum) {

if (userRole !== "admin") return alert("Admin only ❌");

currentFlight = flightNum;

db.ref('flights/' + flightNum).once('value').then(snapshot => {

const f = snapshot.val();

document.getElementById("editFlightName").value = f.flight_name || "";
document.getElementById("editOrigin").value = f.origin || "";
document.getElementById("editDestination").value = f.destination || "";
document.getElementById("editDeparture").value = f.departure_time || "";
document.getElementById("editArrival").value = f.arrival_time || "";
document.getElementById("editDate").value = f.date || "";
document.getElementById("editStatus").value = f.status || "";

// ✅ LOAD GATE
document.getElementById("editGate").value = f.gate || "";

document.getElementById("editModal").style.display = "block";

});

}


// ================= UPDATE =================
function updateFlight() {

db.ref('flights/' + currentFlight).update({

flight_name: document.getElementById("editFlightName").value,
origin: document.getElementById("editOrigin").value,
destination: document.getElementById("editDestination").value,
departure_time: document.getElementById("editDeparture").value,
arrival_time: document.getElementById("editArrival").value,
date: document.getElementById("editDate").value,
status: document.getElementById("editStatus").value,

// ✅ UPDATE GATE
gate: document.getElementById("editGate").value

}).then(() => {

alert("Flight updated successfully ✅");
closeModal();
loadFlights();

});

}


// ================= CLOSE MODAL =================
function closeModal() {
document.getElementById("editModal").style.display = "none";
}


// ================= DELETE =================
function deleteFlight(flightNum) {

if (userRole !== "admin") return alert("Admin only ❌");

if (confirm("Delete?")) {
db.ref('flights/' + flightNum).remove();
loadFlights();
}

}


// ================= AUTH =================
auth.onAuthStateChanged(user => {

hideLoader();

if (user) {
handleUserRole(user.email);
}

});
function showAddRow() {
  const table = document.getElementById("flightTable");

  // prevent multiple add rows
  if (document.getElementById("addRow")) return;

  const row = table.insertRow(1);
  row.id = "addRow";

  row.innerHTML = `
    <td>NEW</td>
    <td><input type="text" placeholder="Flight Name"></td>
    <td><input type="text" placeholder="From"></td>
    <td><input type="text" placeholder="To"></td>
    <td><input type="time"></td>
    <td><input type="time"></td>
    <td>
      <select>
        <option>On Time</option>
        <option>Delayed</option>
        <option>Cancelled</option>
      </select>
    </td>
    <td><input type="text" placeholder="Gate"></td>
    <td><input type="date"></td>
    <td>
      <button onclick="saveFlight(this)">Save</button>
      <button onclick="cancelAdd()">Cancel</button>
    </td>
  `;
}

function saveFlight(btn) {
  const row = btn.parentElement.parentElement;
  const inputs = row.querySelectorAll("input, select");

  row.innerHTML = `
    <td>FL${Math.floor(Math.random()*1000)}</td>
    <td>${inputs[0].value}</td>
    <td>${inputs[1].value}</td>
    <td>${inputs[2].value}</td>
    <td>${inputs[3].value}</td>
    <td>${inputs[4].value}</td>
    <td class="${getStatusClass(inputs[5].value)}">${inputs[5].value}</td>
    <td>${inputs[6].value}</td>
    <td>${inputs[7].value}</td>
    <td>
      <button onclick="editRow(this)">Edit</button>
      <button onclick="deleteRow(this)">Delete</button>
    </td>
  `;
}

function cancelAdd() {
  document.getElementById("addRow").remove();
}

function getStatusClass(status) {
  if (status === "Delayed") return "status-delayed";
  if (status === "Cancelled") return "status-cancelled";
  return "status-ontime";
}

document.getElementById("refreshBtn").onclick = function() {
  location.reload();
};