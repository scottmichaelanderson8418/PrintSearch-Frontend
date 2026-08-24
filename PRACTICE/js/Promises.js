//WebDev Simplified
//Promises

//example of a promise
// let p = new Promise((resolve, reject) => {
// 	let a = 1 + 1;
// 	if (a == 2) {
// 		resolve("Success");
// 	} else {
// 		reject("Failed");
// 	}
// });

// p.then((message) => {
// 	console.log("This is in the then " + message);
// }).catch((message) => {
// 	console.log("This is in the catch " + message);
// });

// const userLeft = false;
// const userWatchingCatMeme = false;

// function watchTutorialCallback(callback, errorCallback) {
// 	if (userLeft) {
// 		errorCallback({
// 			name: "User Left",
// 			message: ":(",
// 		});
// 	} else if (userWatchingCatMeme) {
// 		errorCallback({
// 			name: "User Watching Cat Meme",
// 			message: "WebDevSimplified < Cat",
// 		});
// 	} else {
// 		callback("Thumbs up and Subscribe");
// 	}
// }

// watchTutorialCallback(
// 	(message) => {
// 		console.log("Success: " + message);
// 	},
// 	(error) => {
// 		console.log(error.name + " " + error.message);
// 	},
// );

//Promises prevent callback hell :)
// const userLeft = false;
// const userWatchingCatMeme = false;

// function watchTutorialPromise() {
// 	return new Promise((resolve, reject) => {
// 		if (userLeft) {
// 			reject({
// 				name: "User Left",
// 				message: ":(",
// 			});
// 		} else if (userWatchingCatMeme) {
// 			reject({
// 				name: "User Watching Cat Meme",
// 				message: "WebDevSimplified < Cat",
// 			});
// 		} else {
// 			resolve({
// 				name: "Awesome man",
// 				message: "Thumbs up and Subscribe",
// 			});
// 		}
// 	});
// }

// watchTutorialPromise()
// 	.then((success) => {
// 		console.log(success.name + "  " + success.message);
// 	})
// 	.catch((error) => {
// 		console.log(error.name + " " + error.message);
// 	});

//https://youtu.be/DHvZLI7Db8E?list=PLZlA0Gpn_vH-0FlQnruw2rd1HuiYJHHkm

//lets look at what we cna do with promises

const recordVideoOne = new Promise((resolve, reject) => {
	resolve("Video 1 Recorded");
});

const recordVideoTwo = new Promise((resolve, reject) => {
	resolve("Video 2 Recorded");
});

const recordVideoThree = new Promise((resolve, reject) => {
	resolve("Video 3 Recorded");
});

//Promise.race will show the first one that completes
Promise.race([recordVideoOne, recordVideoTwo, recordVideoThree]).then((message) => {
	console.log(message);
});
