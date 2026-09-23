console.log(age);
let age=25;
//the period between the console.log and the variable declaration causes a ReferenceError because of the temporal dead zone in JavaScript. The variable 'age' is not hoisted in a way that allows it to be accessed before its declaration.
let counter=0;
functiom inner() {
    counter++;
    console.log(counter);
}
return inner;