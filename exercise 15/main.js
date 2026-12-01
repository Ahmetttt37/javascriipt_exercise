const person = { name: "Ahmed", age: 20, city: "mogadishu" };
const person2 = { name: "ali", age: 21, city: "istanbul" };
const person3 = { name: "abdi", age: 22, city: "nierobi" };
for (const key in person, person2, person3) {
    console.log(key + ": " + person[key]);
    console.log(key + ": " + person2[key]);
    console.log(key + ": " + person3[key]);
}
