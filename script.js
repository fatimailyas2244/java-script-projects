let formula="(a^3 - b^3)(a^2+ab+b^2)"
console.log("formula of (a^3-b^3)") ;
let a = 10;
let b = 20;
console.log (a)
console.log (b)
// console.log(c)

try{
let result = riskyFunction();
console.log(result);
}
catch (error) {
    console.error("An error occurred:",error.message)
}
function divide(a,b) {
    if(a===0) {
        throw new Error("Cannot divide by zero");
    }
    return a / b;
}
try{
    console.log(divide(10, 0));
} catch (e) {
    console.error(e.message);
}
