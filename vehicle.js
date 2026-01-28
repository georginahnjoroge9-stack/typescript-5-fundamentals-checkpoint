// Car class implements the Vehicle interface
var Car = /** @class */ (function () {
    // Constructor initializes properties
    function Car(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    // Start method implementation
    Car.prototype.start = function () {
        console.log("Car engine started");
    };
    return Car;
}());
// Create an instance of Car
var myCar = new Car("Audi", "Rs7", 2024);
// Call the start method
myCar.start();
