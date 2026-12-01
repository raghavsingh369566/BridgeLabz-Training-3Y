
class Student {
    constructor(name, marks) {
        this.name = name;
        this.marks = marks;
    }

    calculateAverage() {
        let total = this.marks.reduce(
            (sum, mark) => sum + mark, 0
        );

        return total / this.marks.length;
    }

    calculateGrade() {
        let avg = this.calculateAverage();

        if (avg >= 80) {
            return "A";
        }
        else if (avg >= 60) {
            return "B";
        }
        else if (avg >= 40) {
            return "C";
        }
        else {
            return "F";
        }
    }

    displayResult() {
        console.log("Name:", this.name);
        console.log("Marks:", this.marks);
        console.log("Average:", this.calculateAverage());
        console.log("Grade:", this.calculateGrade());
        console.log("----------------------");
    }
}

// Create 3 students
let s1 = new Student("Rahul", [85, 90, 80, 75, 95]);
let s2 = new Student("Aman", [65, 70, 60, 75, 80]);
let s3 = new Student("Rohit", [30, 35, 25, 40, 20]);

// Display results
s1.displayResult();
s2.displayResult();
s3.displayResult();
