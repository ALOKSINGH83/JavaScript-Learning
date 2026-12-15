// async function greet() {
//     return "hello!";
// }

// greet()
// .then((result) => {
//     console.log("Promise was fulfilled");
//     console.log("The result of promise:", result);
// })
// .catch((err) => {
//     console.log("The error is:", err);
// })

//Await Keyword
h1 = document.querySelector("h1");

function colorChange(color, delay) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
        let num = Math.floor(Math.random() *5) + 1;
        if(num > 3) {
            reject("promise rejected")
        }
        h1.style.color = color;
        console.log(`The color changed to ${color}`);
        resolve("color changed");
        }, delay)
    });
};

async function show() {
    try {
        await colorChange("violet", 1000);
        await colorChange("blue", 1000);
        await colorChange("green", 1000);
        await colorChange("yellow", 1000);
        await colorChange("orange", 1000);
        await colorChange("red", 1000);
        await colorChange("brown", 1000);
    } catch(err) {
        console.log("Error caught");
        console.log(err)
    }
};