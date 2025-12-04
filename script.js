// Get all fields
const form = document.getElementById("form");
const fullname = document.getElementById("fullname");
const email = document.getElementById("email");
const phone = document.getElementById("phone");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

// Add event listeners
form.addEventListener("submit", validateForm);

fullname.addEventListener("change", validateName);
email.addEventListener("change", validateEmail);
phone.addEventListener("change", validatePhone);
password.addEventListener("change", validatePassword);
confirmPassword.addEventListener("change", validateConfirmPassword);

// Validation Functions

function validateName() {
  const name = fullname.value.trim();
  const error = document.getElementById("fullnameError");

  if (name.length < 5) {
    error.textContent = "Full name must be at least 5 characters.";
    return false;
  }

  error.textContent = "";
  return true;
}

function validateEmail() {
  const emailValue = email.value.trim();
  const error = document.getElementById("emailError");

  if (!emailValue.includes("@")) {
    error.textContent = "Enter a valid email (must include @).";
    return false;
  }

  error.textContent = "";
  return true;
}

function validatePhone() {
  const phoneValue = phone.value.trim();
  const error = document.getElementById("phoneError");

  // Check length and not equal to dummy number
  if (phoneValue === "123456789" || !/^\d{10}$/.test(phoneValue)) {
    error.textContent = "Enter a valid 10-digit phone number.";
    return false;
  }

  error.textContent = "";
  return true;
}

function validatePassword() {
  const pass = password.value.trim().toLowerCase();
  const name = fullname.value.trim().toLowerCase();
  const error = document.getElementById("passwordError");

  if (pass.length < 8 || pass === "password" || pass === name) {
    error.textContent = "Password is not strong.";
    return false;
  }

  error.textContent = "";
  return true;
}

function validateConfirmPassword() {
  const pass = password.value.trim();
  const confirm = confirmPassword.value.trim();
  const error = document.getElementById("confirmPasswordError");

  if (pass !== confirm) {
    error.textContent = "Passwords do not match.";
    return false;
  }

  error.textContent = "";
  return true;
}

// Final Form Validation
function validateForm(event) {
  event.preventDefault(); // prevent page refresh

  // Run all validations
  const results = [
    validateName(),
    validateEmail(),
    validatePhone(),
    validatePassword(),
    validateConfirmPassword()
  ];

  // If any validation fails, stop form submission
  for (let i = 0; i < results.length; i++) {
    if (!results[i]) return;
  }

  alert("Form submitted successfully!");
  form.reset();
}
