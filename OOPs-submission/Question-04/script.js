
// Parent Class
class Employee {

    constructor(name, department) {
        this.name = name;
        this.department = department;
    }

    work() {
        console.log(this.name, "is doing general employee work.");
    }
}

// Child Class
class Manager extends Employee {

    constructor(name, department) {
        super(name, department);
    }

    // Method Overriding
    work() {
        console.log(this.name, "is managing the", this.department, "department.");
    }
}

// Creating Objects
let emp1 = new Employee("Rahul", "IT");

let emp2 = new Manager("Aman", "HR");

// Calling Methods
emp1.work();
emp2.work();
