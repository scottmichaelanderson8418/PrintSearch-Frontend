// // const me = {
// // 	talk() {
// // 		return "talking";
// // 	},
// // };

// // console.log(me.talk());

// const isNotStudent = true;

// // const Person = {
// // 	name: "Scott",
// // 	age: 16,
// // 	isNotStudent: true,
// // };

// let myName = "Robbie";

// myName;

// myName.toUpperCase();

// console.log(myName.toUpperCase());

// const nums = [1, 2, 3];

// nums;

// class Person {
// 	talk() {
// 		return 123123;
// 	}
// }

// const me = new Person();

// const you = new Person();

// me.talk(); //?

// console.log(me.talk());

// you.talk();

// console.log(you.talk());

// const a = 1;
// const b = 1;

// a === b; //?

// console.log(a === b);

// const myNameBro = "SiNAAAA";

// myNameBro;

// const c = { skill: "Cooking" };
// const d = { skill: "Cooking" };

// console.log(c === d);

// const now = new Date().getHours();

// console.log(now);

// const oldName = {
// 	name: "Scott",
// };
// const newName = {
// 	name: "Scott",
// };

// oldName === newName;

// console.log(oldName.name === newName.name);

// function incrementAge(age) {
// 	age = age + 1;
// 	return age;
// }

// //primitive is passed in
// // const myAge = 10;

// // incrementAge(myAge);

// // console.log(incrementAge(myAge));

// //object is passed in
// function incrementAge(user) {
// 	user.age = user.age + 1;
// }

// const meDog = {
// 	age: 10,
// };

// console.log(incrementAge(meDog));

// incrementAge(meDog);

// meDog;

// console.log(meDog);

// let a = { name: "Sina" };
// let b = a;

// console.log(b);

// a.name = "Quoli";

// console.log(b);

// a = { name: "Craig" };

// console.log(a);

// console.log(b);

// const pizza = "pizza";

// console.log("${pizza}");

// function getPizza() {
// 	return "pizza";
// }

// console.log(getPizza());

let order;

function orderPizza() {
	console.log("Order Pizza");
	setTimeout(() => {
		order = "pizza";
	}, 2000);

	console.log("Pizza was ordered");
}

orderPizza();

console.log("eat + ${order}");

function myDisplayer(object) {
	return console.log(object);
}

myDisplayer("A");
myDisplayer("B");
myDisplayer("C");

myDisplayer("A");

setTimeout(function () {
	myDisplayer("B");
	myDisplayer("B");
	myDisplayer("B");
}, 1000);

myDisplayer("C");

fetch('https://reqres.in/api/users')
	.then(res => {
		if (res.ok)
		{
			console.log('Success')
		} else
		{
			console.log("not successful");
		}

// fetch('https://reqres.in/api/users', {
// 	method: 'POST',
// 	body: JSON.stringify({
// 		name: 'User 1',
// 	})
// })

//PROMISES - Promises where intended to replace Callbacks
let p = new Promise((resolve, reject) => {
	let a = 1 + 2;
	if (a == 2) {
		resolve("Success");
	} else {
		reject("Failed");
	}
});

p.then((message) => {
	console.log("This is in the then " + message);
}).catch((message) => {
	console.log("This is in the catch " + message);
});

//Callbacks

// const userLeft = false;
// const userWatchingCatMeme = true;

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

//Convert the Callback to Promise
const userLeft = false;
const userWatchingCatMeme = true;

function watchTutorialPromise() {
	return new Promise((resolve, reject) => {
		if (userLeft) {
			reject({
				name: "User Left",
				message: ":(",
			});
		} else if (userWatchingCatMeme) {
			reject({
				name: "User Watching Cat Meme",
				message: "WebDevSimplified < Cat",
			});
		} else {
			resolve("Thumbs up and Subscribe");
		}
	});
}

watchTutorialCallback(
	(message) => {
		console.log("Success: " + message);
	},
	(error) => {
		console.log(error.name + " " + error.message);
	},
);
