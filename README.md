# Form Validation 

---

##  Project Description
Forms are an integral part of websites, and validating form inputs is crucial to ensure data accuracy and security. This Form Validation  verifies user input to make sure the person filling the form is a human and that all details are correct.  

The form contains the following **mandatory fields**:
- Full Name  
- Email ID  
- Phone Number  
- Password  
- Confirm Password  

### Validation Criteria
- **Full Name:** Must be at least 5 characters long.  
- **Email ID:** Must contain the `@` character.  
- **Phone Number:** Must be a valid 10-digit number and not a sequential number like `1234567890`.  
- **Password:** Cannot be `password`, the user’s name, or less than 8 characters.  
- **Confirm Password:** Must match the password.  
- **Error Messages:** If a field is invalid, a descriptive error pops up (e.g., “Enter correct email” or “Password is not strong”).  

Additional validations can be added as per requirement.  

---

##  Technologies Used
- **HTML** – For structure and content  
- **CSS & Bootstrap** – For responsive layout and styling  
- **JavaScript** – Event listeners (`onSubmit`, `onChange`), loops, conditional statements (`if/else`), multiple functions, and DOM manipulation for validation  

---

##  Features
- Full Name validation (min 5 characters)  
- Email validation (must include `@`)  
- Phone number validation (10 digits, not sequential)  
- Password strength validation  
- Confirm password validation (must match password)  
- Real-time error messages for each field  
- Responsive and visually appealing form  
- Can be extended with additional fields and validations  

---

## Project Structure
form-validation-webpage
│
├── index.html      # Main HTML file containing the form
├── style.css       # Styling using CSS & Bootstrap
└── script.js       # JavaScript functionality for validation

