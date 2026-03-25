let currentSection = "home";

function showSection(id) {

    // SCROLL TO TOP
    window.scrollTo({ top: 0, behavior: "smooth" });

    let allSections = document.querySelectorAll("section");

    // CLOSE ALL
    allSections.forEach(sec => {
        sec.classList.add("hidden");
    });

    // OPEN SELECTED
    document.getElementById(id).classList.remove("hidden");

    currentSection = id;

    // LOAD CARDS
    if (id === "cards") {
        loadCards();
    }
}

/* CARDS */
function loadCards() {

    let places = [
        "KARIMNAGAR (KMC)", "WARANGAL (GWMC)", "MAHABUBABAD (MMC)",
        "HYDERABAD (GHMC)", "KHAMMAM (KMC)", "NARSAMPET (NMC)",
        "BHADRACHALAM (BMC)", "NIZAMABAD (NMC)", "SURYAPET (SMC)",
        "SIDDHIPET (SM)", "MAHABUBNAGAR (MMC)", "NALGONDA (NMC)"
    ];

    let container = document.getElementById("cards");
    container.innerHTML = "";

    places.forEach(place => {
        container.innerHTML += `
        <div class="card">
            <h3>${place}</h3>
            <p>Name: Worker</p>
            <p>Batch: 123</p>
            <p>📞 9876543210</p>
        </div>`;
    });
}

/* CALL */
function callNumber(num) {
    window.location.href = "tel:" + num;
}

/* GPS */
function getLocation() {
    navigator.geolocation.getCurrentPosition(function(pos) {
        showSection("gps");

        document.getElementById("location").innerText =
            "Latitude: " + pos.coords.latitude +
            " | Longitude: " + pos.coords.longitude;
    });
}

/* CHAT */
function chatBot() {
    let input = document.getElementById("userInput").value.toLowerCase();
    let output = "Smart Bin X helps manage waste.";

    if (input.includes("bin")) output = "Smart bins send alerts.";
    if (input.includes("complaint")) output = "Use complaint section.";

    document.getElementById("chatOutput").innerText = output;
}

/* COMPLAINT */
function submitComplaint() {
    let name = document.getElementById("name").value;

    if (name === "") {
        alert("Enter your name");
        return;
    }

    document.getElementById("complaintMsg").innerText =
        "Complaint submitted successfully!";
}