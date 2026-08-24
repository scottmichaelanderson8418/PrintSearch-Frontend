//Toggle password viewer for original password
const passwordInput01 = document.getElementById("password");
const togglePassword01 = document.getElementById("togglePassword01");

togglePassword01.addEventListener("click", () => {
	const type = passwordInput01.getAttribute("type") === "password" ? "text" : "password";
	passwordInput01.setAttribute("type", type);

	// Optionally toggle the icon
	togglePassword01.textContent = type === "password" ? "👁️" : "🙈";
});

//Toggle password viewer for password test
const passwordInput02 = document.getElementById("passwordTest");
const togglePassword02 = document.getElementById("togglePassword02");

togglePassword02.addEventListener("click", () => {
	const type = passwordInput02.getAttribute("type") === "password" ? "text" : "password";
	passwordInput02.setAttribute("type", type);

	// Optionally toggle the icon
	togglePassword02.textContent = type === "password" ? "👁️" : "🙈";
});

//Form registration for new user
const formE1 = document.querySelector(".form-registration");

//When the user clicks the submit button
// Attach an event listener to the form to catch the "submit" event
formE1.addEventListener("submit", (event) => {
	// 1. Stop the browser from refreshing the page and sending the form data to a URL
	event.preventDefault();

	const username = document.getElementById("email").value;
	const role = document.getElementById("role").value;

	localStorage.setItem("usernameLoggedIn", username);
	localStorage.setItem("usernameRole", role);

	// 2. Extract all the input values from the form using the FormData API
	const formData = new FormData(formE1);

	// 3. Convert the FormData object into a standard JavaScript object { key: value }
	// This works because your HTML inputs have 'name' attributes (e.g., name="email")
	const data = Object.fromEntries(formData);

	// 4. Log the object to the console for debugging (see the email, password, etc.)
	console.log(data);

	// 5. Build a string of HTML using Template Literals to display the submitted values
	let htmlOutput = `
<p><strong>Email:</strong> ${data.email}</p>
<p><strong>Password:</strong> ${data.password}</p>
<p><strong>Role:</strong> ${data.role}</p>`;

	// 6. Inject that HTML string into the element with id="results" on your page
	document.getElementById("results").innerHTML = htmlOutput;

	// 7. Wait 3000 milliseconds (3 seconds) and then execute the 'submitUserRegistration' function
	setTimeout(submitUserRegistration, 3000);
});

async function submitUserRegistration() {
	if (validateForm()) {
		console.log("--- submit button clicked to register new user ---");

		let email = document.getElementById("email").value;
		let password = document.getElementById("password").value;
		let role = document.getElementById("role").value;

		let userObject = {
			username: email, // Removed template literals here
			password: password, // Removed template literals here
			role: role, // Removed template literals here
		};

		try {
			const loginPage = "http://127.0.0.1:5500";
			const apiBaseUrl = "http://127.0.0.1:8082";
			// const loginPage = "https://printsearchapp.scottmichaelandersondev.com";
			// const apiBaseUrl = "";

			const response = await fetch(`${apiBaseUrl}/api/register/user`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
				},
				//JSON.stringify(userObject) - this function converts the JavaScript userObject to a JSON userObject
				body: JSON.stringify(userObject), // Removed the extra { userObject } wrapping
			});

			// if (!response.ok) {
			// 	console.log("Request to server has failed");
			// 	throw new Error("Invalid credentials for registration request");
			// }

			if (!response.ok) {
				// Get the actual error message from the server if possible
				const errorDetail = await response.text();
				console.error("Server Error Detail:", errorDetail);
				throw new Error(errorDetail || "Invalid registration request");
			}
			const token = await response.text();

			localStorage.setItem("token", token);

			console.log("token = " + token);

			alert("Registration Successful! Redirecting...");

			window.location.href = `${loginPage}`;
		} catch (error) {
			console.error("Error:", error);
			document.getElementById("results").innerText = "Registration failed I am sorry: " + error.message;
		}
	}
}

validateForm();

document.addEventListener("click", validateForm);

document.addEventListener("keydown", function (event) {
	if (event.key === "Enter") {
		validateForm();
	}
});

function validateForm() {
	let emailField = document.getElementById("email").value;
	let passwordField = document.getElementById("password").value;
	let passwordTestField = document.getElementById("passwordTest").value;
	let roleField = document.getElementById("role").value;

	// Reset background colors
	document.getElementById("email").style.backgroundColor = "#FFFFFF";
	document.getElementById("password").style.backgroundColor = "#FFFFFF";
	document.getElementById("passwordTest").style.backgroundColor = "#FFFFFF";

	if (emailField === "" || passwordField === "" || passwordTestField === "") {
		// alert("Please fill in all required fields.");

		if (emailField === "") {
			document.getElementById("email").style.backgroundColor = "#f69291";
		}

		if (passwordField === "") {
			document.getElementById("password").style.backgroundColor = "#f69291";
		}

		if (passwordTestField === "") {
			document.getElementById("passwordTest").style.backgroundColor = "#f69291";
		}
		return false;
	}

	if (passwordField !== passwordTestField) {
		// alert("Passwords do not match");

		document.getElementById("password").style.backgroundColor = "#f69291";
		document.getElementById("passwordTest").style.backgroundColor = "#f69291";
		return false;
	}

	return true;
}
