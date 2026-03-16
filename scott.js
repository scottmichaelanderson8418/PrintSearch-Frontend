// 1. Get references to the form and results div
const formE1 = document.getElementById("number-form");
const resultsDiv = document.getElementById("results");

const multiply = function (a, b) {
	return a * b;
};

let output = multiply(numberA, numberB);

formE1.addEventListener("submit", (event) => {
	//1. stop the page from refreshing
	event.preventDefault();

	//2. Extract data from the form
	const formData = new FormData(formE1);
	const data = Object.fromEntries(formData);

	//3. Convert Strings to numbers and calculate
	const numA = parseFloat(data.numberA);
	const numB = parseFloat(data.numberB);
	const output = multiply(numA, numB);

	console.log(data);

	//4. Display the results
	let htmlOutput = `
<p><strong>NumberA:</strong> ${data.numA}</p>
<p><strong>NumberB:</strong> ${data.numB}</p>
<p><strong>Output: </strong> ${data.output}</p>`;

	document.getElementById("results").innerHTML = htmlOutput;
});
