const form = document.getElementById("appointmentForm");
const result = document.getElementById("result");
const dateInput = document.getElementById("date");

dateInput.min = new Date().toISOString().split("T")[0];

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const department = document.getElementById("department").value;
  const date = document.getElementById("date").value;

  result.textContent =
    `Thank you ${name}. Your appointment request for ${department} on ${date} has been submitted.`;

  form.reset();
});