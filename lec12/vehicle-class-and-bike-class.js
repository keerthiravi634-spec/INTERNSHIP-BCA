class Vehicle {
    start() {
        console.log("Vehicle Started");
    }
}

class Bike extends Vehicle {
    ride() {
        console.log("Bike is Riding");
    }
}

let b = new Bike();
b.start();
b.ride();