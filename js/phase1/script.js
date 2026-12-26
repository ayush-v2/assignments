// ## Console & Basics

// 1. Print `"Hello JavaScript"` in the console.
console.log("Hello JavaScript");
// 2. Print your name, age, and city using one `console.log()`.
console.log(`My name is Ayush , age - 22 and i live in bhopal`)
// 3. Print a warning message using `console.warn()`.
console.warn(`This page may be in danger`)
// 4. Print an error message using `console.error()`.
console.log(`No user is found`)
// 5. Use `console.table()` to display an array of 5 numbers.
console.log(['Ayush' , 'Gourav' , 'sarthak' , 'aryan' , 'satyam']);

// ## Variables

// 1. Create a variable called `studentName` and store your name in it.
var studentName = 'Ayush Sharma'
// 2. Create a variable `age` and print it.
var age = 21;
console.log(age);

// 3. Create two variables and swap their values.
var a = 10;
var b = 12;
console.log(`a: ${a} , b: ${b}`);

//swapping logic
var c = a;
a = b;
b = c;
console.log(`a : ${a} , b : ${b}`);

// 4. Create a constant variable for `PI` and print it.
const PI = 3.14;
console.log(PI);

// 5. Declare a variable without assigning a value and print it.
var emptyVar;
console.log(emptyVar);

// 6. Create a variable `score` and increase it by 10.
var score = 10;
score += 10;
console.log(score);

// 7. Create three variables for first name, last name, and full name.
var firstName = "Ayush"
var lastName = "Sharma"
console.log(firstName + lastName)

// ## Data Types

// 1. Create variables of type string, number, boolean, null, and undefined.
var str = "Ayush"
var num = 21
var bool = true
var empty = null
var undef ; 

// 2. Check the type of different variables using `typeof`.
console.log(`str : ${typeof(str)} , num : ${typeof(num)} , bool : ${typeof(bool)} , empty : ${typeof(empty)} , undef : ${typeof(undef)} `);

// 3. Store your mobile number in a variable and check its type.
var mobileNumber = 1234567890;
console.log(mobileNumber);

// 4. Create a variable with value `null` and check its type.
console.log(`empty : ${typeof(empty)}`);

// 5. Create a bigint number and print it.
var bigNumber = 10n;
console.log(bigNumber);

// ## Type Conversion & Coercion

// 1. Convert the string `"50"` into a number.
var randString = "50";
console.log(Number(randString));
// 2. Convert the number `100` into a string.
var randNumber = 50;
console.log(String(randNumber))

// 3. Convert `"true"` into a boolean.
var randBool = "true";
console.log(Boolean(randBool));

// 4. Check the output of:
// - `"5" + 2`
// - `"5" - 2`
// - `true + 1`

console.log( "5" + 2) // 52
console.log("5" - 2) // 3
console.log(true + 1) // 2
// 1. Create a variable with value `"123abc"` and convert it into a number.
console.log(Number("123abc")) // nan

// 2. Use `parseInt()` on `"500px"`.
console.log(parseInt('500px')) ; // 500


// ## Operators

// 1. Add two numbers and print the result.
var num1 = 39
var num2 = 93
console.log(num1 + num2)

// 2. Find the remainder when 25 is divided by 4.
console.log(25 % 4); // 1

// 3. Find the square of a number using exponent operator.
console.log(2 ** 4) // 16

// 4. Increment a variable using `++`.
console.log(num1++);

// 5. Decrement a variable using `-`.
console.log(num1-1);

// 6. Use `+=` operator to increase a variable by 20.
num1 += 20;
console.log(num1);

// 7. Compare two numbers using `>`, `<`, `>=`, `<=`.
console.log(25 > 12)
console.log(25 >= 12)
console.log(25 < 12)
console.log(25 <= 12)

// 8. Check if two values are strictly equal using `===`.
console.log(25 === "25");

// 9. Compare `"10"` and `10` using both `==` and `===`.
console.log(10 == "10") // true
console.log(10 === "10") // false

// 10. Create two boolean variables and test `&&`, `||`, and `!`.
if(25>12 && 12<23){
    console.log(true)
}

// ## Strings

// 1. Create a string and print its length.
console.log(firstName.length);

// 2. Convert a string into uppercase.
console.log(firstName.toUpperCase()) // ye method hai na to ()

// 3. Convert a string into lowercase.
console.log(firstName.toLowerCase())

// 4. Check if a string includes the word `"JavaScript"`.
let newStr = "I love JavaScript";
console.log(newStr.includes("JavaScript"))

// 5. Extract the word `"World"` from `"Hello World"`.
console.log("Hello World".slice(6))

// 6. Replace `"apple"` with `"mango"` in a sentence.
let newStr1 = "Who the hell like apple"
let s1 = newStr1.replace("apple" , "Mango")
console.log(s1)

// 7. Split `"HTML,CSS,JS"` into an array.
console.log("Html,Css,Js".split(","))

// 8. Remove extra spaces from a string.
console.log("         hi        ".trim())

// 9. Repeat the word `"Hi"` 5 times.
console.log("Hi".repeat(5));

// 10. Print the first character of a string.
console.log(firstName[0]);
// 11. Use template literals to print:`"My name is Aman and I am 20 years old"`
console.log(`"My name is Aman and I am 20 years old"`)

// ## Numbers & Math

// 1. Round `4.7` using `Math.round()`.
console.log(Math.round(4.7))

// 2. Find the square root of 81.
console.log(Math.sqrt(81));

// 3. Find the maximum number from `10, 20, 5, 99`.
console.log(Math.max(10 , 20 , 5 , 99))

// 4. Generate a random number between 1 and 10.
console.log(Math.floor(Math.random()*10)+1)

// 5. Convert `"99.99"` into an integer.
console.log(parseInt("99.99"))

// 6. Check whether `25` is an integer or not.
console.log(Number.isInteger(25))

// 7. Use `toFixed(2)` on `3.141592`.
let n = 3.141592
console.log(n.toFixed(2)) // set precision ke liye

// ## Conditionals

// 1. Check whether a number is positive or negative.
// 2. Check whether a number is even or odd.
// 3. Check whether a person is eligible to vote.
// 4. Find the largest among two numbers.
// 5. Find the largest among three numbers.
// 6. Check whether a year is a leap year.
// 7. Check whether a number is divisible by both 3 and 5.
// 8. Create a simple grading system:
// - 90+ → A
// - 75+ → B
// - 50+ → C
// - below 50 → Fail
// 1. Check whether a character is a vowel or consonant.
// 2. Create a calculator using `switch` statement.
// 3. Print the day name based on a number (1–7).
// 4. Check whether a username is `"admin"` and password is `"1234"`.

// ## Truthy & Falsy

// 1. Check whether an empty string is truthy or falsy.
// 2. Check whether `0` is truthy or falsy.
// 3. Check whether `[]` is truthy or falsy.
// 4. Create a variable and print `"Valid"` if it has a value otherwise print `"Invalid"`.

// ---

// ## Ternary Operator

// 1. Check whether a number is even or odd using ternary operator.
// 2. Check whether age is above 18 using ternary operator.
// 3. Find the greater number between two values using ternary operator.


// ## Mixed Practice Questions

// 1. Create a mini biodata program using variables and template literals.
// 2. Calculate the area of a rectangle.
// 3. Calculate the simple interest.
// 4. Convert temperature from Celsius to Fahrenheit.
// 5. Convert kilometers into meters.
// 6. Calculate total marks and percentage of 5 subjects.
// 7. Calculate electricity bill based on units consumed.
// 8. Create a username generator using first name and birth year.
// 9. Check whether a string starts with a specific letter.
// 10. Count the total characters in a sentence excluding spaces.

// ## Logical Thinking Questions

// 1. Take two numbers and print which one is greater.
// 2. Check whether a number lies between 10 and 50.
// 3. Check whether a password length is greater than 8.
// 4. Check if a person can drive:
// - age > 18
// - has license = true
// 1. Check whether a number is divisible by 2, 3, or both.
// 2. Print `"Good Morning"`, `"Good Afternoon"`, or `"Good Evening"` based on time.
// 3. Find whether a number is a multiple of 10.
// 4. Create a simple discount calculator.
// 5. Check whether a product is in stock.
// 6. Calculate final bill after GST.