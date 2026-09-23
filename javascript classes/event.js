class student {
    constructor(name, marks) {
        this.name = name;
        this.marks = marks;
    }
    display() {
        console.log("name",this.name)
        console.log("marks",this.marks)
    }
}
const student1 = new student("John", 85);
student1.display();