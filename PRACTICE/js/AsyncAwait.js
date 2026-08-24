//AsyncAwait make Promises easier to work with

function makeRequest(location) {
	return new Promise((resolve, reject) => {
		console.log(`Making request to ${location}`);
		if (location === "Google") {
			resolve("Google says hi");
		} else {
			reject("We can only talk to Google");
		}
	});
}

function processRequest(response) {
	return new Promise((resolve, reject) => {
		console.log("Processing response");
		resolve(`Extra Information + ${response}`);
	});
}

// makeRequest("Google")
// 	.then((response) => {
// 		console.log("Response Received");
// 		return processRequest(response);
// 	})
// 	.then((processedResponse) => {
// 		console.log(processedResponse);
// 	})
// 	.catch((error) => {
// 		console.log(error);
// 	});

async function doWork() {
	try {
		//await will wait for the request to finish before continuing
		const response = await makeRequest("Google");
		console.log("Response Received");
		const processedResponse = await processRequest(response);
		console.log(processedResponse);
	} catch (error) {
		console.log(error);
	}
}
doWork();

console.log("Step 1: Start boiling water.");

// This takes 3 seconds, so JS pushes it to the background
setTimeout(() => {
	console.log("Step 2: Water is boiled! Add pasta.");
}, 3000);

console.log("Step 3: Set the dinner table.");

////Async Code
// makeRequest("Facebook")
// 	.then((response) => {
// 		console.log("Response Received");
// 		return processRequest(response);
// 	})
// 	.then((processedResponse) => {
// 		console.log("Processed Response");
// 	})
// 	.catch((err) => {
// 		console.log(err);
// 	});

//Lets do this ascynchronously
// async function doWork() {
// 	try {
// 		//
// 		const response = await makeRequest("Google");
// 		console.log("Response Received");

// 		//
// 		const processedResponse = await processRequest(response);
// 		console.log(processedResponse);
// 	} catch (err) {
// 		console.log(err);
// 	}
// }

// doWork();
