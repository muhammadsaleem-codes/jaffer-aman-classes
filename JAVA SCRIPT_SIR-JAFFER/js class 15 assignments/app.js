// Task 1: Student Name Checker
// Ek input field banayein jahan student apna naam enter kare.
// Requirements:
// • Agar naam empty ho to input ka background red ho.
// • Agar naam ki length 3 se kam ho to text red ho.
// • Agar naam 3 ya us se zyada characters ka ho to text green ho.
// • Valid naam hone par console mein Welcome Student print ho.



// Q = 1



var userName = document.getElementById('userName')
function validetion() {
    if (userName.value == "") {
        userName.style.backgroundColor = "red"
    }
    else if (userName.value.length < 3) {
        userName.style.color = "red"

    }
    else if (userName.value.length >= 3) {
        console.log("Welcome Student", userName.value)
        userName.style.color = "green"

    }
}


// Task 2: Password Length Validator
// Ek password input banayein.
// Requirements:
// • Password ki length 5 se kam ho to red color.
// • Length 5 se 7 ho to orange color.
// • Length 8 ya us se zyada ho to green color.
// • onblur par validation perform honi chahiye.

// Q = 2;


var userPassword = document.getElementById('userPassword')
function passwordValid() {
    if (userPassword.value.length < 5) {
        userPassword.style.color = "red"
    }
    else if (userPassword.value.length <= 7) {
        userPassword.style.color = "orange"

    }
    else {
        userPassword.style.color = "green"

    }
}

// Task 3: Global vs Local Scope
// Neeche diye gaye code ka output predict karein:



// Q = 3


var studentName = "Ali";
function foo() {
    var studentName = "Ahmed";
    console.log(studentName);   // ahmed
}
foo();
console.log(studentName); //ali

// Task 4: ATM PIN Validation System
// Ek ATM PIN input field banayein.
// Requirements:
// • PIN exactly 4 digits ka hona chahiye.
// • Agar PIN 4 digits se kam ya zyada ho to red text.
// • Agar PIN exactly 4 digits ho to green text.
// • Submit button click karne par:
// – Valid PIN: PIN Accepted
// – Invalid PIN: Invalid PIN
// Logic Challenge: Aapko .value.length aur if/else use karna hai.


Q = 4
var saleemBankAtm = document.getElementById('saleemBankAtm')
var labelAtm = document.getElementById('labelAtm')
function saleemAtm() {

    if (saleemBankAtm.value.length === 4) {
        saleemBankAtm.style.color = "green"
        labelAtm.innerHTML = "PIN Accepted"
    }

    else {
        labelAtm.innerHTML = "Invalid PIN"
        labelAtm.style.color = "red"
    }
}



// Task 5: E-Commerce Product Image Changer
// Ek simple shopping website ka product image section banayein.
// Requirements:
// • Page par ek shoe image show karein.
// • Mouse image ke upar aaye to second image show ho.
// • Mouse image se bahar jaye to original image wapas aa jaye.
// • Ek button bhi banayein jo image change kare.
// Logic Challenge: Ek hi image ke src ko JavaScript se change karna hai.
// Events:
// • onmouseover
// • onmouseout
// • onclick

// Q = 5


var showImg = document.getElementById('show-img')
function showScendImg() {
    showImg.src = './imges/second-img.jpg'

}

function showOldImg() {
    showImg.src = './imges/images.jpg'

}

// Task 6: Smart Registration Form
// Ek registration form banayein jisme:
// • Full Name
// • Email
// • Password
// • Confirm Password
// Requirements:
// • Input par focus karne se background light blue ho.
// • Input se bahar jaane par validation ho.
// • Name ki length 3 se kam na ho.
// • Password minimum 8 characters ka ho.
// • Confirm Password aur Password same hone chahiye.
// • Agar sab valid ho to Registration Successful print ho.
// Bonus:
// • Har input ke neeche error message show karein.



// Q = 6



var fullName = document.getElementById('fullName')
var userEmail = document.getElementById('userEmail')
var userPassword = document.getElementById('userPassword')
var ConfirmPassword = document.getElementById('Confirm-password')
function studentRegisterForm() {
    
    
    if (fullName.value.length < 3) {
        document.getElementById('fullNameLabel').innerHTML = 'Invalid Name'
    }
    else {
        document.getElementById('fullNameLabel').innerHTML = 'Correct Name'
    }
    
    if (userPassword.value.length >= 8) {
        document.getElementById('PasswordLabel').innerHTML = 'Password Accepted'
    }
    else {
        document.getElementById('PasswordLabel').innerHTML = 'Invalid Password'

    }

    if (userPassword.value === ConfirmPassword.value  && userPassword.value.length !== 0) {
        document.getElementById('ConfirmLabel').innerHTML = "Correct Password"
    }
    else if (userPassword.value !== ConfirmPassword.value) {
        document.getElementById('ConfirmLabel').innerHTML = 'password did not match'
    }
   

    if (
        fullName.value.length >= 3 &&
        userPassword.value.length >= 8 &&
        userPassword.value === ConfirmPassword.value
    ) {
        alert("Registration Successful")
    }
}




// Task 7: Movie Ticket Booking System
// Ek movie ticket booking page banayein.
// Requirements:
// • User apna naam enter kare.
// • User tickets ki quantity enter kare.
// • Per ticket price Rs. 500 ho.
// • Total bill calculate karein.
// • Agar tickets 5 se zyada hon to 10% discount dein.
// • Agar name empty ho to booking allow na karein.


// Q = 7;
// function movieBooking() {
// var userName =document.getElementById('user-Name')
// var quantity =Number(document.getElementById('Quantity').value)
//  var ticketPrice = 500;   
//  var total = ticketPrice * quantity
//     document.getElementById('totalBill').innerHTML = total
// if(userName.value == ""){
//     document.getElementById('user-label').innerHTML= "please enter you are name";
//     alert('Enter ur name')
// } else if(quantity > 5){

// }

// }


// Q = 8
// Task 8: Traffic Light Simulator
// Teen buttons banayein:
// • Red
// • Yellow
// • Green
// Button click karne par traffic light ka color change hona chahiye. Saath message bhi show karein:
// • Red -> STOP
// • Yellow -> READY
// • Green -> GO
// Bonus:
// • Har button ke click par console mein bhi message print karein


function red() {
    var redbtn = document.getElementById('redbtn')
    redbtn.style.background = "red"
    console.log("stop");

}

function blue() {
    var bluebtn = document.getElementById('bluebtn')
    bluebtn.style.backgroundColor = 'blue'
    console.log('READY');

}

function green() {
    var greenbtn = document.getElementById('greenbtn')
    greenbtn.style.backgroundColor = 'green'
    console.log('go');

}


// Q = 9

// Code 1


// var a = 10;
// function test() {
//  var a = 20;
//  console.log(a); //20
// }
// test();
// console.log(a)  // 10


// Code 2
if (true) {
    var user = "Jaffar";
}
console.log(user);  // we can access it it will be jaffer


//Code 3
// function calculate() {
//  var num1 = 50;
//  var num2 = 100;
//  return num1 + num2;
// }
// console.log(calculate());

//Q = 10
// function checkName() {
//  var input = document.getElementById("name"); // id galat le ha edar
//  if (input.value.length < 3) {
//  input.style.color = "red";
//  } else {
//  input.style.color = "green";
//  }
// }
//
//<input type="text" id="username">
//<button onclick="checkName()">
//Check Name
//</button>


