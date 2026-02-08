/*let a = 12

let b = "hello";

console.log(a);
console.log(b);
*/

/*const a = 5
let b = "good";
console.log(a);
console.log(b);
*/

/*if (true) {
    var x = 10;
}

console.log(x);
*/

/*if(true) {
    let y = 20;
    const z = 30;
}

console.log(y,z);
*/

//var x = 10;
//var x = 20;

/*let y = 30;
let y = 40;

//const z = 50;
//const z = 60;

console.log(x);*/

/*const ob = {a: 10};
ob.a = 20;*/

/*const arr = [10, 20, 30]
arr[1] = 40
console.log(arr)*/

/*let x = 50;

function func() {
    let y = 100;
   
    console.log(x,",", y);
}
func();*/


/*function func1() {
    const x = 10;


function func2() {
    const y = 20;
    console.log(x, y);
}
func2();
}
func1();*/

/*let n = 5;
function a() {
    let n = 10;
    console.log(n);
}
a();
console.log(n);
*/

/*let n = 40;
if(true) {
    let n = 80;
    console.log(n);
}
console.log(n);*/

/*let x = 2;

let y = x*x;

console.log(y);*/

/*let y = 30;
if(true) {
    let y = 40;
    console.log(y)
}
console.log(y);*/

/*let a = 5;
function test() {
    let a = 10;
    console.log(a);
}
test();
console.log(a);


function greet(name) {
    return "Hello," + name;
}
console.log(greet("Alisha"))*/


// javascript data types
/* Number
let n1 = 2;
console.log(n1)

let n2 = 1.3;
console.log(n2)

let n3 = Infinity;
console.log(n3)

let n4 = 'something here too' / 2;
console.log(n4)*/

// String

/*let s1 = "Hello There";
console.log(s1);

let s2 = 'Single quotes work fine';
console.log(s2);

let s3 = `can embed \${s1}`;
console.log(s3);*/

//Boolean
/*let b1 = true;
console.log(b1);

let b2 = false;
console.log(b2);
*/

// null
/*let age = null;
console.log(age)*/

// undefined
/*let a;
console.log(a);*/

// symbol
/*let a1 = Symbol("Geeks");
let a2 = Symbol("Geeks");
console.log(a1 == a2);*/

// bigint
/*let b = BigInt("0b1010101001010101010011111111111111111")
console.log(b);*/

// Non Primitive data types
// 1.Object
/*let hyg = {
    type: "Company",
    Location: "Noida"
}
console.log(hyg.type)*/

// 2.Arrays
/*let a1 = [1, 2, 3, 4, 5];
console.log(a1);

let a2 = [1, "two", {name:"Object"}, [3, 4, 5]];
console.log(a2);*/

// 3.Function
/*function greet(name) { return "Hello," + name + "!";}
console.log(greet("Homelander"));*/

//Date Object
/*let currentDate = new Date();
console.log(currentDate);*/

/*let pattern = /Hello/;
let result = pattern.test("Hello, world!");
console.log(result);

let x = 42;
console.log(x)

x = "hello";
console.log(x)

x = [1,2,3]
console.log(x)

let s = "hello";
console.log(s.length);

let x = 42;
console.log(x.toString());

let y = true;
console.log(y.toString());

console.log(typeof NaN);
console.log(NaN === NaN);*/

/*let e1 = Symbol("abc");
let e2 = Symbol("dbs");
console.log(e1=== e2);


let x = 42;
let y = 42.4;

console.log(typeof x);
console.log(typeof y);*/

/*let d1 = "fgf";
let d2 = 'g';

console.log(typeof d1);
console.log(typeof d2);

var x = 10;
console.log(x);

let y = 20;
console.log(y);

const z = 40;
console.log(z); 

if (true) {
    var x = 10;
    let y = 20;
    const z = 30;
}

//console.log(x);
//console.log(y);
//console.log(z);

function example() {
    var x = 10;
    let y = 20;
    const z = 30;
    console.log(x,y,z);
}

example();

console.log(x);
console.log(y);
console.log(z);*/

/*const sum = 5 + 3;
const diff = 10 - 2;
const p = 4 * 2;
const q = 8/2;
console.log(sum, diff, p , q);*/

/*let n = 10;
n += 5;
n *= 2;
console.log(n);*/

/*console.log(10 > 5);
console.log(10 === "10");

const a = true, b = false;
console.log(a && b);
console.log(a || b);
*/

/*const res = 5 & 1;
console.log(res);

const age = 14;
const status = age >= 18 ? "Adult" : "Minor";
console.log(status);*/

/*let n1, n2
const re = (n1 = 1, n2 = 2, n1 + n2);
console.log(re);

let x = 7;
console.log(++x);
console.log(x--);*/
/*
const obj = {length: 10};
console.log("length" in obj);
console.log([] instanceof Array);*/

/*const big1 = 123456789012345678901234567890n;
const big2 = 987654321098765432109876543210n;
console.log(big1 + big2);*/

/*const s = "Hello" + " " + "Maeve";
console.log(s);*/

/*
const obj = {name : "hughie", address: {city: "new york"}}
console.log(obj.address?.city);
console.log(obj.contact?.phone);*/

/*const age = 18;
if (age >= 18) {
    console.log("You are an adult.");
}

const score = 40;
if (score >= 50) {
    console.log("you passed.");
} else {
    console.log("you failed.");
}

const temp = 10;
if (temp > 30) {
    console.log("It's hot.");
} else if (temp >= 20) {
    console.log("It's warm");
} else {
    console.log("Its cold!!");
}

const day = "Friday";
switch (day) {
    case "Monday":
        console.log("Start of the week.");
        break;
    
    case "Friday":
        console.log("End of the workweek.");
        break;
    default:
        console.log("It's a regular day.");
}*/

/*let a = 5;
console.log(a === 5 ? "a is equal to 5" : "a is not equal to 5");*/

/*for (let x = 2; x <= 8; x++){
    console.log("Value of x:" + x);
}*/

let x = 5
for (let i = 1; i <=10; i++){
    console.log(x * i);
}
