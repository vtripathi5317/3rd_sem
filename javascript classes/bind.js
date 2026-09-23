const student = {
  name: "John",
};
function show() {
  console.log("student",this.name);
}
const x=show.bind(student);
x();