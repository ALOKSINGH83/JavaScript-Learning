//Dog API using axios
let btn = document.querySelector('button');

btn.addEventListener("click", async () => {
    let img = document.querySelector('img');
    let image = await getImage();
    img.setAttribute("src", image);
})

let url = 'https://dog.ceo/api/breeds/image/random';

async function getImage() {
    try {
        let res = await axios.get(url);
        return res.data.message;
    } catch(e) {
        console.log("ERROR - ",e);
        return "No image found";
    }
};