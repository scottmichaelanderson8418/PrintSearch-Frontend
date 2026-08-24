// function sayHello() {
// 	return "Hello World";
// }

// let message = sayHello();

// console.log(message);

// console.log(sayHello());

// sayHello();

// // function multiply(a, b) {
// // 	return a * b;
// // }

// // let result = multiply(4, 3);

// // // console.log(result)

// // multiply(4, 3);

// function checkAge(age) {
// 	if (age < 18) {
// 		return "Too Young";
// 	}
// 	return "Access Granted";
// }

// let resultCheckAge = checkAge(15);

// console.log(resultCheckAge);

// let x = findMax(1, 123, 500, 115, 44, 88);

// function findMax() {
// 	//set max to negative infinity?
// 	let max = -Infinity;
// 	for (let i = 0; i < arguments.length; i++) {
// 		if (arguments[i] > max) {
// 			max = arguments[i];
// 		}
// 	}
// 	return max;
// }

// console.log("x = " + x);

// // function multiply(a, b) {
// // 	return a * b;
// // }

// const multiply = (a, b) => a * b;

// let someMultiple = multiply(5, 4);

// console.log(someMultiple);

// This function does have its own this value
const person01 = {
	name: "John",
	greet: function () {
		return this.name;
	},
};

console.log(person01);
console.log(person01.greet());

// Arrow functions do not have their own this functions
const person02 = {
	name: "John",
	greet: () => {
		return this.name;
	},
};
console.log(person02);
console.log(person02.greet());
