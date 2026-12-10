function user1(){
    alert("click ok")
    setTimeout(() => {
        console.log("ali");
    }, 2000);
   return({id: 100, name: "ahmed"})
}
console.log(user1());

console.log("------------------------------------")

function nonBlockingFunction() {
    setTimeout(() => {
        console.log("Non-blocking operation completed!");
    }, 4000);
}

console.log("Start");

nonBlockingFunction();

console.log("End");