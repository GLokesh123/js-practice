//functions

//hosting: all functions move upward
function fun(a,b)
{
    return a+b;
}
console.log(fun(1,2));
function fun(a,b)
{
    return a-b;
}




//to override hosting
const add=function (a,b){ return a+b}
console.log(add(1,2))

//function declaration
function add(a,b) {return a+b}

//function expression
const add1=function (a,b){ return a+b}
console.log(add1(1,2))

//arrow function
//no curly braces
const add2=(a,b)=>a+b;

//arrow function
//with curly braces
const add3=(a,b)=>{return a+b}







