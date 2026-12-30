//functions

//hosting: all functions move upward
// function fun(a,b)
// {
//     return a+b;
// }
// console.log(fun(1,2));
// function fun(a,b)
// {
//     return a-b;
// }




// //to override hosting
// const add=function (a,b){ return a+b}
// console.log(add(1,2))

//function declaration
//function add(a,b) {return a+b}

//function expression
// const add1=function (a,b){ return a+b}
// console.log(add1(1,2))

// //arrow function
// //no curly braces
// const add2=(a,b)=>a+b;

// //arrow function
// //with curly braces
// const add3=(a,b)=>{return a+b}


//arrays
// let arr=new Array()
// console.log(typeof arr)

let arr1=['hie',12,'12.0',1.9]
// console.log(arr1)

// arr1.push(100)
// console.log(arr1)
//arr1.pop()

//for loop
// for(let i=0;i<arr1.length;i++){
// console.log(arr1[i])
// }


//for of
// for(let i of arr1){
//     console.log("* "+i)
// }


//spread operator
// let arr2=[...arr1,1,3,4,5,...arr1]
// console.log(arr2)


// //Higher order function
// arr1.forEach((v,i,a)=>{
//     console.log(v+" "+i+" "+a)
// })

//console.log(arr1.map(val=>val*2))

console.log(arr1.filter(val=> val%2 === 0))


let obj={
    id:12,
    name:'loki',
    skills:['java','mysql','DSA'],
    greet: function(){console.log("good morning")}
}

obj.greet()
console.log(obj.skills)









