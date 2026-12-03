const form = document.getElementById("contactForm");
const errorMessage = document.getElementById("errorMessage");
const apiResult = document.getElementById("apiResult");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const messageInput = document.getElementById("message");

// Clear errors when the user starts correcting a field
[nameInput, emailInput, phoneInput, messageInput].forEach(input => {
input.addEventListener("input", () => {
errorMessage.textContent = "";
});
});

// Validate the form
form.addEventListener("submit", function(event) {
event.preventDefault();

errorMessage.textContent = "";
apiResult.textContent = "";

if (
nameInput.value.trim() === "" ||
emailInput.value.trim() === "" ||
phoneInput.value.trim() === "" ||
messageInput.value.trim() === ""
) {
errorMessage.textContent = "Please complete all required fields.";
return;
}

// Check email format
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

if (!emailPattern.test(emailInput.value.trim())) {
errorMessage.textContent = "Please enter a valid email address.";
return;
}

errorMessage.textContent = "Form submitted successfully!";

// Fetch data from a public API
fetch("https://jsonplaceholder.typicode.com/users/1")
.then(response => {
if (!response.ok) {
throw new Error("API request failed");
}
return response.json();
})
.then(data => {
apiResult.textContent =
"API Connection Successful! Example user: " + data.name;
})
.catch(error => {
apiResult.textContent = "Unable to load API data. Please try again.";
console.error(error);
});
});
