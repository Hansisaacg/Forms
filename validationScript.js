// JavaScript code for form validation
const form = document.getElementById("myForm");
const inputField = document.getElementById("inputField");

form.addEventListener("submit", function(event) {
  event.preventDefault(); // Prevent form from submitting

  const inputValue = inputField.value.trim(); // Retrieve the input field value
  const pattern = /^[a-zA-Z0-9]+$/; // Regular expression for alphanumeric

  if (pattern.test(inputValue)) {
    alert("✅ Form submitted successfully!\nYou entered: " + inputValue);
    inputField.value = ""; // Clear input field
  } else {
    alert("❌ Error: Please enter only letters and numbers.");
  }
});
