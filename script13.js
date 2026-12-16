//Passing headers using axios request
const url = 'https://catfact.ninja/fact'

async function getFacts() {
    try {
        const config = { header: {Accept: "application/json"}};
        let res = await axios.get(url, config);
        console.log(res.data);
    } catch(err) {
        console.log("ERROR - ", err);
    }
};