// Get query string values (like ?name=Ahmed&members=4)
const urlParams = new URLSearchParams(window.location.search);

const familyName = urlParams.get('name') || "Guest";
const inviteCount = urlParams.get('members') || "N/A";

// Fill the values into HTML
document.getElementById("family").textContent = familyName;
document.getElementById("count").textContent = inviteCount;
