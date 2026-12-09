const numbers1 = [1, 2, 3, 4, 5];
const num  = [...numbers1, 76, 90, 100]
console.log(num)


console.log("-------------------")

function multiply(...numbers) {
    return numbers.reduce((total, number) => total * number, 1);
}

console.log(multiply(2, 3));       
console.log(multiply(2, 3, 4));    
console.log(multiply(1, 2, 3, 4, 5)); 
