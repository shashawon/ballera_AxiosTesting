const token = localStorage.getItem("token");

let allBookings = [];
let filteredBookings = null;

if (!token) {
  window.location.href = "/ballera_AxiosTesting/index.php";
}

// LOGOUT
const logout = document.getElementById("logout");
logout.addEventListener("click", () => {
  localStorage.removeItem("token");
  window.location.href = "/ballera_AxiosTesting/index.php";
});

// CREATE BOOKING
const formBooking = document.getElementById("formBooking");

formBooking.addEventListener("submit", async (e) => {
  e.preventDefault();

  const formData = new FormData(formBooking);
  const data = Object.fromEntries(formData.entries());

  try {
    const res = await axios.post("http://localhost:3001/booking", {
      firstname: data.fname,
      lastname: data.lname,
      totalprice: 111,
      depositpaid: true,
      bookingdates: {
        checkin: data.ci,
        checkout: data.co,
      },
      additionalneeds: data.an,
    });

    if (res.status === 200 || res.status === 201) {
      const bookingID = res.data.bookingid;

      const booking = await getData(bookingID);

      if (booking) {
        if (!allBookings.find((b) => b.id === bookingID)) {
          allBookings.push({
            id: bookingID,
            ...booking,
            createdAt: new Date(),
          });
        }

        filteredBookings = null; // show all after create
        renderTable();
      }
    }
  } catch (err) {
    console.log("Booking creation error:", err);
  }
});

// RENDER TABLE
function renderTable() {
  const tbody = document.getElementById("tbody");
  tbody.innerHTML = "";

  const list = filteredBookings || allBookings;

  const sorted = list.sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
  );

  sorted.forEach((data) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${data.id}</td>
      <td>${data.firstname}</td>
      <td>${data.lastname}</td>
      <td>${data.totalprice}</td>
      <td>${data.depositpaid ? "Yes" : "No"}</td>
      <td>${data.bookingdates.checkin}</td>
      <td>${data.bookingdates.checkout}</td>
      <td>${data.additionalneeds}</td>
      <td>
        <button onclick="editRow(this, ${data.id})">Edit</button>
        <button onclick="deleteRow(this)">Delete</button>
      </td>
    `;

    tbody.appendChild(row);
  });
}

// GET BOOKING
async function getData(id) {
  try {
    const res = await axios.get(`http://localhost:3001/booking/${id}`);
    return res.data.booking;
  } catch (err) {
    console.log("Error fetching booking:", err.response?.status || err.message);
    return null;
  }
}

// SEARCH (SHOW ONE ONLY)
const displayData = document.getElementById("displayData");

displayData.addEventListener("submit", async (e) => {
  e.preventDefault();

  const bookingID = Number(document.getElementById("bookingID").value);

  const data = await getData(bookingID);

  if (!data) {
    alert("Booking not found");
    return;
  }

  if (!allBookings.find((b) => b.id === bookingID)) {
    allBookings.push({
      id: bookingID,
      ...data,
      createdAt: new Date(),
    });
  }

  // show only searched booking
  filteredBookings = allBookings.filter((b) => b.id === bookingID);

  renderTable();
});

// SHOW ALL BUTTON
function showAll() {
  filteredBookings = null;
  renderTable();
}

// DELETE
function deleteRow(btn) {
  const row = btn.parentElement.parentElement;
  const id = Number(row.children[0].innerText);

  allBookings = allBookings.filter((b) => b.id !== id);

  if (filteredBookings) {
    filteredBookings = filteredBookings.filter((b) => b.id !== id);
  }

  renderTable();
}

// EDIT
function editRow(btn, id) {
  const row = btn.parentElement.parentElement;
  const cells = row.querySelectorAll("td");

  cells[1].innerHTML = `<input value="${cells[1].innerText}">`;
  cells[2].innerHTML = `<input value="${cells[2].innerText}">`;
  cells[3].innerHTML = `<input type="number" value="${cells[3].innerText}">`;
  cells[4].innerHTML = `<input value="${cells[4].innerText === "Yes"}">`;
  cells[5].innerHTML = `<input type="date" value="${cells[5].innerText}">`;
  cells[6].innerHTML = `<input type="date" value="${cells[6].innerText}">`;
  cells[7].innerHTML = `<input value="${cells[7].innerText}">`;

  cells[8].innerHTML = `<button onclick="saveRow(this, ${id})">Save</button>`;
}

// SAVE UPDATE
async function saveRow(btn, id) {
  const row = btn.parentElement.parentElement;
  const inputs = row.querySelectorAll("input");

  const updatedData = {
    firstname: inputs[0].value,
    lastname: inputs[1].value,
    totalprice: Number(inputs[2].value),
    depositpaid: inputs[3].value === "true",
    bookingdates: {
      checkin: inputs[4].value,
      checkout: inputs[5].value,
    },
    additionalneeds: inputs[6].value,
  };

  try {
    await axios.put(`http://localhost:3001/booking/${id}`, updatedData);

    const index = allBookings.findIndex((b) => b.id === id);
    if (index !== -1) {
      allBookings[index] = {
        ...allBookings[index],
        ...updatedData,
      };
    }

    renderTable();
  } catch (err) {
    console.log("Update failed:", err);
  }
}
