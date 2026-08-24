let scottVarOne = 16;
let scottVarTwo = "scottVarTwo";
console.log(scottVarOne + " " + scottVarTwo);

const isStudent = true;
const isLoggedIn = false;
console.log(isStudent + " " + isLoggedIn);

const hobbies = ["coding", "gaming", "working out", "planet fitness"];
console.log(hobbies[0]);
console.log(hobbies[1]);
console.log(hobbies[2]);
const person = {
	name: "Scott",
	age: 16,
	isStudent: true,
};
console.log(person.name);
console.log(person.age);
console.log(person.isStudent);

function addTwoNumbers(num1, num2) {
	return num1 + num2;
}

addTwoNumbers(5, 10);
console.log("addTwoNumbers(5, 10) = " + addTwoNumbers(5, 10));

for (let i = 0; i < hobbies.length; i++) {
	console.log("hobbies[" + i + "] = " + hobbies[i]);
}

//javascript waits without freezing up the entire program
//This is an example of asynchronous programming

console.log("start");
setTimeout(() => {
	console.log("This is a delayed message");
}, 2000);
console.log("end");

//arrow functions
const add = (a, b) => a + b;

console.log(add(3, 4));

function introduce(person) {
	console.log("Hello, my name is " + person.name);
	if (person.age >= 18) {
		console.log("I am an adult.");
	} else {
		console.log("I am a minor.");
	}
}

introduce(person);

const a = 1;
const b = 1;

const me = {
	talk() {
		return "Hello boy I talk a lot";
	},
};

me.talk();

