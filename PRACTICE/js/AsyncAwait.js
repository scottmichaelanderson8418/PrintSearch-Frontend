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
async function doWork() {
	try {
		//
		const response = await makeRequest("Google");
		console.log("Response Received");

		//
		const processedResponse = await processRequest(response);
		console.log(processedResponse);
	} catch (err) {
		console.log(err);
	}
}

doWork();
