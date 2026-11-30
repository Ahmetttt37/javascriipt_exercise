let car ={
    make: "Toyota",
    model: "Corolla",
    year: 2022,

    start: function(){
        console.log("the car has started", this.model)

    }
};
car.start();
