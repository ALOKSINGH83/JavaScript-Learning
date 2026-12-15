async function greet() {
    return "hello!";
}

greet()
.then((result) => {
    console.log("Promise was fulfilled");
    console.log("The result of promise:", result);
})
.catch((err) => {
    console.log("The error is:", err);
})