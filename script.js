// Set the minimum booking date to today.
const dateInput = document.getElementById("date");
const today = new Date();
const todayString = today.getFullYear() + "-" +
  String(today.getMonth() + 1).padStart(2, "0") + "-" +
  String(today.getDate()).padStart(2, "0");

dateInput.min = todayString;

// When a user clicks a movie's Book Now button,
// select that movie in the booking form.
const bookButtons = document.querySelectorAll(".book-btn");
const movieSelect = document.getElementById("movie");

bookButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    movieSelect.value = button.dataset.movie;
    document.getElementById("booking").scrollIntoView({ behavior: "smooth" });
  });
});

// Show a demo booking confirmation.
const bookingForm = document.getElementById("bookingForm");
const confirmation = document.getElementById("confirmation");

bookingForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const movie = movieSelect.value;
  const date = dateInput.value;
  const time = document.getElementById("time").value;
  const tickets = Number(document.getElementById("tickets").value);
  const total = tickets * 180;

  if (!movie || !date || !time || tickets < 1 || tickets > 10) {
    alert("Please fill all booking details correctly.");
    return;
  }

  confirmation.style.display = "block";
  confirmation.innerHTML =
    "<strong>Booking request received!</strong><br>" +
    "Movie: " + movie + "<br>" +
    "Date: " + date + "<br>" +
    "Show: " + time + "<br>" +
    "Tickets: " + tickets + "<br>" +
    "Total amount: ₹" + total +
    "<br><small>This is a demo only. No real tickets or payment have been created.</small>";

  confirmation.scrollIntoView({ behavior: "smooth", block: "nearest" });
});
