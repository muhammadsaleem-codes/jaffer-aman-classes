// function calculater(num1 , num2, operator){
//     console.log("num1", num1);
//     console.log("num2", num2);
    
  
//     if(operator === "+"){
//         return num1 + num2
//     }
//     else if(operator === "-"){
//         return num1 -num2
//     }
//     else if(operator === "*"){
//         return num1 * num2
//     }
//     else if(operator === "/"){
//         return num1 / num2
//     }
//     else if(operator === "%"){
//         return num1 % num2

//     }
//     else{
//         return "please enter a valid number" ;
//     }

// }

// var plus = calculater(12, 14, "o")
// var minus =calculater(23, 14, "-")
// var mltipule= calculater(2, 14, "*")
// var devide = calculater(10, 14, "/")
//  var modolo =calculater(2, 14, "%")
//  console.log(plus);
 

// Part 1 – Basic Functions
// Easy
// Q1. Hello World

// greet() naam ka function banao jo console mein Hello World! print kare.


// Q = 1


//  function great() {
//     console.log("hello world");
//  }
//  great()


//  Q =2


// Q2. Student Introduction

// introduceStudent() naam ka function banao jo console mein ye information print kare:

// Student Name

// Age

// Course Name

// function introduceStudent() {
//     var studentName = "muhammad saleem";
//     var stdage =  13;
//     console.log("Student Name", studentName, "and student Age", stdage);
    
// }

// introduceStudent()




// Q3. Welcome Message

// welcomeUser() naam ka function banao jo user se prompt ke through naam le aur alert mein show kare:

// Welcome, Jaffar!


// function welcomeUser() {
//     var userName =prompt("enter you are Name")
//     alert("welcome " + userName);
    
// }


// welcomeUser()


// . Even or Odd

// checkNumber() naam ka function banao jo user se ek number le aur check kare ke number Even hai ya Odd.

// Part 2 – Parameters & Arguments
// Easy to Medium


// function checkNumber(number) {
//     if(number % 2 === 0){
//         return "Even Number " + number
//     }

//     else {
//         return "Odd number " +  number
//     }


// }

// var numbers = checkNumber(prompt("enter you are  number"))
// console.log(numbers);



// Q5. Add Two Numbers

// addNumbers(num1, num2) naam ka function banao jo dono numbers ko add karke result console mein print kare.



// function addNumbers(num1, num2) {
//    return num1 + num2    
// }

// var sumNumber = addNumbers(12, 13);
// console.log(sumNumber);





// Q6. Student Details

// studentDetails(name, age, course) function banao.

// Example:


// javascript
// studentDetails("Ali", 20, "Web Development")
// Output:


// text
//  Ali
// Age: 
// Course: 

// function studentDetails(){
//     var  name = "Ali"
//     var age =  18;
//     var course = "Web Development"
//     var allInfos = "Student Name: " + name + " Age " + age + " Course " + course
//     return allInfos

//     }

// var studentInfos = studentDetails()
// console.log(studentInfos);




// 7. Calcul
//ate Rectangle Area
// calculateArea(length, width) function banao jo rectangle ka area calculate kare.
// Formula:
// text
// Area = Length × Width


// function calculateArea(length, width){
//     console.log("length" , length);
//     console.log("Width" , width);


//     return length * width
    
// }


// var areaCalc = calculateArea(14, 45)
// console.log(areaCalc);




// 8. Full Name Generator

// getFullName function banao jo first name aur last name combine karke full name return kare.

// Example:


// javascript
// var result = getFullName("Muhammad", "Ali")
// console.log(result)
// Part 3 – Default Parameters
// Medium



// function getFullName(firstName, lastName) {
//      var fullName = firstName + lastName
//     return fullName
// }
// var getNames = getFullName(" muhammad ", "saleem")
// console.log(getNames);



// Q= 9
// function greetUser(userName = "Guest") {

//     return userName
// }

// var greetuser = greetUser()
// console.log("welcome", greetuser);




// Q10. Product Price

// calculatePrice(price, quantity = 1) function banao jo product ki total price calculate karke return kare.

// Example:

// javascript
// calculatePrice(500, 3)
// Expected Output:
// text
// 1500
// Agar quantity provide na ki jaye to default quantity 1 honi chahiye.

// Part 4 – Return Statement
// Medium


// function calculatePrice(price, quantity = 1){
// return price * quantity
    
// }

// var producet  = calculatePrice(200, 3)
// console.log(producet);



// Q11. Square Calculator
// square(number) function banao jo number ka square return kare.
// Example:
// javascript
// var result = square(5)
// console.log(result)
// Output: 25



// function square(number){
//     return number * number
// }
// var getSquare = square(14);
// console.log(getSquare);



// function findMaximum(num1, num2){
//     if(num1 > num2){
//         return num1
//     }
//     else{
//         return num2
    
//     }
// }

// var founddMaximum = findMaximum(12, 16)
// console.log(founddMaximum);




// function calculater(num1 , num2, operator){
//     console.log("num1", num1);
//     console.log("num2", num2);
//     if(operator === "+"){
//         return num1 + num2
//     }
//     else if(operator === "-"){
//         return num1 -num2
//     }
//     else if(operator === "*"){
//         return num1 * num2
//     }
//     else if(operator === "/"){
//         return num1 / num2
//     }
//     else if(operator === "%"){
//         return num1 % num2

//     }
//     else{
//         return "please enter a valid number" ;
//     }

// }

// var plus = calculater(12, 14, "+")
// var minus =calculater(23, 14, "-")
// var mltipule= calculater(2, 14, "*")
// var devide = calculater(10, 14, "/")
//  var modolo =calculater(2, 14, "%")
//  console.log(plus);

// function calculateGrade(marks){
//     if(marks >= 80){
//         return "A"
//     }
//     else if (marks >= 70){
//         return "B"
//     }
//     else if (marks >= 60){
//         return "C"
//     }
//     else if(marks >= 50){
//         return "D"
//     }
//     else {
//         return "Fail"
//     }
// }

// var gradTkaer = calculateGrade(90);
// console.log(gradTkaer);


// Q15. Mini Shopping Calculator

// Ek function banao:


// javascript
// shoppingCalculator(productPrice, quantity, discount)
// Requirements:

// Product ki total price calculate karo.

// Discount subtract karo.

// Final amount return karo.

// Result console mein show karo.

// Example:


// javascript
// var bill = shoppingCalculator(1000, 3, 500)

// console.log("Final Bill:", bill)
// Expected Output:


// text
// // Final Bill: 2500






