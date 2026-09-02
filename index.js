function display (result) {
    console.log(result);
} 
function cal(a,b,callback) {
    callback(a+b);
}
cal(5,6,display);