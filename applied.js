const student1={
    name:"student 1",
}
const student2={
    name:"student 2",
}
function introduce(city){
    console.log(`Hello, my name is ${this.name}`);
}
introduce.call(student1,"New York");
introduce.call(student2,"Los Angeles");