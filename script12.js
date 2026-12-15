//JSON Accessing
let jsonRes = '{"fact":"A cat rubs against people not only to be affectionate but also to mark out its territory with scent glands around its face. The tail area and paws also carry the cat\u2019s scent.","length":174}';

let validRes = JSON.parse(jsonRes);
console.log(validRes);

let obj = {
    name: "Alok",
    age: 21,
    college: "AITD",
    marks: 72,
};

let jsonData = JSON.stringify(obj);
console.log(jsonData);