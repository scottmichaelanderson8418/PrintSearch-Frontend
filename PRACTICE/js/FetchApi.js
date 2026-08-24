// fetch("https://cat-fact.herokuapp.com").then((res) => console.log(res));

// //WebDev Simplified
// //Fetch API

// fetch("https://pokeapi.co/api/v2/pokemon/ditto", {
// 	method: "POST",
// 	headers: { "Content-Type": "application/json" },

// 	body: JSON.stringify({
// 		name: "User 1",
// 	}),
// })
// 	.then((res) => {
// 		return res.json();
// 	})
// 	.then((res) => {
// 		if (res.ok) {
// 			console.log("SUCCESS");
// 		} else {
// 			console.log("NOT SUCCESSFULL");
// 		}
// 	})
// 	.then((data) => console.log(data))
// 	.catch((error) => console.log("ERROR"));

console.log(fetch("https://pokeapi.co/api/v2/pokemon/ditto"));

fetch("https://pokeapi.co/api/v2/pokemon/ditto", {
	method: "POST",
	headers: {
		"Content-Type": "application/json",
	},
	body: JSON.stringify({
		name: "User 1",
	}),
})
	.then((res) => {
		if (res.ok) {
			console.log("SUCCESS FETCH");
		} else {
			console.log("NOT SUCCESSFUL FETCH");
		}
	})
	.then((data) => console.log(data))
	.catch((error) => console.log("ERROR"));
