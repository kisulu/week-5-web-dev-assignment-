// 🚜 Tractor Hire Calculator

// Constants
const RATE_PER_HOUR = 500; // cost per hour

// Handle form submission
document.getElementById("tractorForm").addEventListener("submit", function(e) {
  e.preventDefault();

  // Get values
  const name = document.getElementById("name").value;
  const hours = parseInt(document.getElementById("hours").value);
  const location = document.getElementById("location").value;

  // Calculate cost
  let totalCost = hours * RATE_PER_HOUR;

  // Show result
  const result = document.getElementById("result");
  result.innerHTML = `✅ Hello ${name}, hiring a tractor for ${hours} hours at ${location} will cost <strong>KES ${totalCost}</strong>.`;
});
