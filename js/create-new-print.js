const formE1 = document.querySelector(".create-new-print-form");

formE1.addEventListener("submit", (event) => {
	event.preventDefault();

	// 1. Get the actual data from the form
	const formData = new FormData(formE1);
	const rawData = Object.fromEntries(formData);

	// 2. Define your defaults
	const defaults = {
		id: "0",
		customer_pin: "N/A",
		customer_revision: "N/A",
		date: "N/A",
		diameter_low: "0",
		dmg_drawing_path: "N/A",
		face_length_low: "0",
		new_base_price: "0.00",
		originating_customer: "N/A",
		part_no: "N/A",
		pdf_path: "N/A",
		prev_part_no: "N/A",
		product_code: "N/A",
		scanned_path: "N/A",
		subcontractor: "N/A",
		xlsm_path: "N/A",
		xlsx_path: "N/A",
		drawing_name: "N/A",
		customer: "N/A",
		oem: "N/A",
		diameter_high: "0.00",
		face_length_high: "0.00",
		bearing_min: "0.00",
		bearing_max: "0.00",
		date_created: "00/00/0000",
		rev_number: "N/A",
		steps: "N/A",
		type: "N/A",
	};

	// 3. Merge them: If rawData has a value, use it. Otherwise, use the default.
	const data = {};
	for (const key in defaults) {
		// This checks if the field is missing OR just an empty string
		data[key] = rawData[key] && rawData[key].trim() !== "" ? rawData[key] : defaults[key];
	}

	console.log(data);

	// 4. Now your htmlOutput will never show "undefined" or empty
	let htmlOutput = `
        <p><strong>ID:</strong> ${data.id}</p>
        <p><strong>CUSTOMER PIN:</strong> ${data.customer_pin}</p>
        <p><strong>CUSTOMER REVISION:</strong> ${data.customer_revision}</p>
        <p><strong>DATE:</strong> ${data.date}</p>
        <p><strong>DIAMETER LOW:</strong> ${data.diameter_low}</p>
        <p><strong>DMG DRAWING PATH:</strong> ${data.dmg_drawing_path}</p>
        <p><strong>FACE LENGTH LOW:</strong> ${data.face_length_low}</p>
        <p><strong>NEW BASE PRICE:</strong> ${data.new_base_price}</p>
        <p><strong>ORIGINATING CUSTOMER:</strong> ${data.originating_customer}</p>
        <p><strong>PART NO:</strong> ${data.part_no}</p>
        <p><strong>PDF PATH:</strong> ${data.pdf_path}</p>
        <p><strong>PREV PART NO:</strong> ${data.prev_part_no}</p>
        <p><strong>PRODUCT CODE:</strong> ${data.product_code}</p>
        <p><strong>SCANNED PATH:</strong> ${data.scanned_path}</p>
        <p><strong>SUBCONTRACTOR:</strong> ${data.subcontractor}</p>
        <p><strong>XLSM PATH:</strong> ${data.xlsm_path}</p>
        <p><strong>XLSX PATH:</strong> ${data.xlsx_path}</p>

        <p><strong>Print Name:</strong> ${data.drawing_name}</p>
        <p><strong>CUST:</strong> ${data.customer}</p>
        <p><strong>OEM:</strong> ${data.oem}</p>
        <p><strong>DIA:</strong> ${data.diameter_high}</p>
        <p><strong>FACE LENGTH:</strong> ${data.face_length_high}</p>
        <p><strong>BEARING MIN:</strong> ${data.bearing_min}</p>
        <p><strong>BEARING MAX:</strong> ${data.bearing_max}</p>
        <p><strong>DATE CREATED:</strong> ${data.date_created}</p>
        <p><strong>REV NUM:</strong> ${data.rev_number}</p>
        <p><strong>STEPS:</strong> ${data.steps}</p>
        <p><strong>TYPE:</strong> ${data.type}</p>
    `;

	document.getElementById("results").innerHTML = htmlOutput;

	// Optional: Pass the cleaned data to your submission function
	setTimeout(() => submitCreateNewPrintForm(data), 3000);
});
async function submitCreateNewPrintForm(data) {
	console.log("--- submit button clicked to create new print ---");

	let printDetailObject = {
		id: data.id,
		customer_pin: data.customer_pin,
		customer_revision: data.customer_revision,
		date: data.date,
		diameter_low: data.diameter_low,
		dmg_drawing_path: data.dmg_drawing_path,
		face_length_low: data.face_length_low,
		new_base_price: data.new_base_price,
		originating_customer: data.originating_customer,
		part_no: data.part_no,
		pdf_path: data.pdf_path,
		prev_part_no: data.prev_part_no,
		product_code: data.product_code,
		scanned_path: data.scanned_path,
		subcontractor: data.subcontractor,
		xlsm_path: data.xlsm_path,
		xlsx_path: data.xlsx_path,
		drawing_name: data.drawing_name,
		customer: data.customer,
		oem: data.oem,
		diameter_high: data.diameter_high,
		face_length_high: data.face_length_high,
		bearing_min: data.bearing_min,
		bearing_max: data.bearing_max,
		date_created: data.date_created,
		rev_number: data.rev_number,
		steps: data.steps,
		type: data.type,
	};

	try {
		const loginPage = "http://127.0.0.1:5500";
		const apiBaseUrl = "http://127.0.0.1:8082";
		// const loginPage = "https://printdrawingapp.scottmichaelandersondev.com";
		// const apiBaseUrl = "";

		const response = await fetch(`${apiBaseUrl}/api/print/create`, {
			method: "POST",
			headers: {
				"Content-Type": "application/json",
			},
			body: JSON.stringify(printDetailObject), // Removed the extra { userObject } wrapping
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

		alert("Create New Print Successful! Redirecting...");

		// window.location.href = `${loginPage}`;
		window.location.href = "admin-home.html";
	} catch (error) {
		console.error("Error:", error);
		document.getElementById("results").innerText = "Registration failed I am sorry: " + error.message;
	}
}

validateForm();

document.addEventListener("click", validateForm);

document.addEventListener("click", submitCreateNewPrintForm());

submitCreateNewPrintForm();

document.addEventListener("keydown", function (event) {
	if (event.key === "Enter") {
		validateForm();
	}
});

function validateForm() {
	// Grab all input values
	// let idField = document.getElementById("id").value;
	let drawingNameField = document.getElementById("drawing_name").value;
	let customerField = document.getElementById("customer").value;
	let oemField = document.getElementById("oem").value;
	let diameterHighField = document.getElementById("diameter_high").value;
	let faceLengthHighField = document.getElementById("face_length_high").value;
	let bearingMinField = document.getElementById("bearing_min").value;
	let bearingMaxField = document.getElementById("bearing_max").value;
	let dateCreatedField = document.getElementById("date_created").value;
	let revNumberField = document.getElementById("rev_number").value;
	let stepsField = document.getElementById("steps").value;
	let typeField = document.getElementById("type").value;

	// Reset background colors
	let fields = [
		// "id",
		"drawing_name",
		"customer",
		"oem",
		"diameter_high",
		"face_length_high",
		"bearing_min",
		"bearing_max",
		"date_created",
		"rev_number",
		"steps",
		"type",
	];

	fields.forEach((fieldId) => {
		document.getElementById(fieldId).style.backgroundColor = "#FFFFFF";
	});

	// Check for empty fields
	let emptyFound = false;
	fields.forEach((fieldId) => {
		if (document.getElementById(fieldId).value === "") {
			document.getElementById(fieldId).style.backgroundColor = "#f69291";
			emptyFound = true;
		}
	});

	if (emptyFound) {
		// alert("Please fill in all required fields.");
		return false;
	}

	return true;
}
