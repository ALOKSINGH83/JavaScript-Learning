//First API Request
let url = 'https://catfact.ninja/fact';

fetch(url)
.then((res) => {
    return res.json();
})
.then((data1) => {
    console.log("Data 1: ", data1);
    return fetch(url);
})
.then((res) => {
    return res.json();
})
.then((data2) => {
    console.log("Data 2: ", data2);
})
.catch((err) => {
    console.log("ERROR: ",err);
});