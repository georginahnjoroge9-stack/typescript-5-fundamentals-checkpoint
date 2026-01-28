// Vehicle interface defines the structure of a vehicle
interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void;
}

// Car class implements the Vehicle interface
class Car implements Vehicle {
  make: string;
  model: string;
  year: number;

  // Constructor initializes properties
  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  // Start method implementation
  start(): void {
    console.log("Car engine started");
  }
}

// Create an instance of Car
const myCar = new Car("Audi", "Rs7", 2024);

// Call the start method
myCar.start();
