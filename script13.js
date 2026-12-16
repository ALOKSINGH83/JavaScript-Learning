let btn = document.querySelector('button');
let p = document.querySelector('#result');

btn.addEventListener("click", async () => {
    let facts = await getFacts();
    p.innerText = facts;
})

let url = 'https://catfact.ninja/fact';

async function getFacts() {
    try {
        let res = await axios.get(url);
        return res.data.fact;
    } catch(e) {
        console.log("ERROR - ",e);
        return "No fact found";
    }
};