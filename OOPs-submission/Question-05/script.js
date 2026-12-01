
// User Class
class User {

    constructor(name, rating) {
        this.name = name;
        this.rating = rating;
    }
}

// Driver Class inherits User
class Driver extends User {

    constructor(name, rating, vehicle, vehicleNumber) {
        super(name, rating);

        this.vehicle = vehicle;
        this.vehicleNumber = vehicleNumber;
    }
}

// Trip Class
class Trip {

    constructor(fromLocation, toLocation, distance) {
        this.fromLocation = fromLocation;
        this.toLocation = toLocation;
        this.distance = distance;
    }

    calculateFare() {

        if (
            this.distance === undefined ||
            this.distance === null ||
            this.distance === "" ||
            !Number.isFinite(this.distance) ||
            this.distance < 0
        ) {
            throw new Error("Invalid distance. Please enter a valid distance.");
        }

        let fare = this.distance * 15;

        return fare;
    }
}

// Creating Objects
let user1 = new User("Rahul", 4.5);

let driver1 = new Driver(
    "Aman",
    4.8,
    "Swift Dzire",
    "UP27AB1234"
);

// Valid Trip
try {

    let trip1 = new Trip("Mathura", "Agra", 60);

    console.log("Customer:", user1.name);
    console.log("Customer Rating:", user1.rating);

    console.log("Driver:", driver1.name);
    console.log("Vehicle:", driver1.vehicle);
    console.log("Vehicle Number:", driver1.vehicleNumber);

    console.log("From:", trip1.fromLocation);
    console.log("To:", trip1.toLocation);
    console.log("Distance:", trip1.distance, "KM");

    console.log("Total Fare: Rs.", trip1.calculateFare());

}
catch (error) {
    console.log("Error:", error.message);
}

// Invalid Trip
try {

    let trip2 = new Trip("Mathura", "Delhi", -20);

    console.log("Total Fare:", trip2.calculateFare());

}
catch (error) {
    console.log("Trip Failed:", error.message);
}
