// Assignment 1: Student Profile System
// Tasks:
// 1. Student ka object create karein.
// 2. Console mein student ka name print karein.
// 3. Dot notation se age access karein.
// 4. Bracket notation se email access karein.
// 5. Student ki city update karein.
// 6. Ek new property course add karein.
// 7. isActive property delete karein.
// 8. Check karein ke email property object mein exist karti hai ya nahi.


// Assignment 1: Student Profile System
// var student = {
//     fullName: 'muhammad saleem',
//     age: 30,
//    email: "abc@xyz.com",
//    city: 'karachi',
//   isActive: true,
// }


// student.city = 'khuzdar'
// student.course = 'Java Script'


// console.log(student);

// console.log(student.fullName);
// console.log(student.age);
// console.log(student['email']);

// Assignment 2: Product Information
// Ek product object banayein:
// Tasks:
// 1. Product ka name print karein.
// 2. Product ki price update karein.
// 3. Stock mein 5 products add karein.
// 4. discount property add karein.
// 5. brand property delete karein.
// 6. Check karein ke stock property exist karti hai ya nahi.

// Assignment 2: Product Information

// var product = {
//  name: "Laptop",
//  price: 150000,
//  brand: "Dell",
//  stock: 10,
//  isAvailable: true
// }
// console.log(product.name);
// product.price= 14000;
// product.stock += 5;
// product.discount = 10;
// console.log(product);




// Assignment 3: Duplicate Properties
// Questions:
// 1.  Console mein object print karne par kya output aayega?
// 2.  Duplicate properties mein kaunsi value save hogi?
// 3.  JavaScript duplicate keys ko kaise handle karti hai
// Assignment 3: Duplicate Properties

// var user = {
//     name: "Ali",
//     age: 20,
//     name: "Ahmed",
//     city: "Karachi",
//     age: 25
// } 

// // console.log(object); // object is not defined 


// user.age = 23; /// it will update the property age value 
// console.log(user);




// Assignment 4: School Management System
// Tasks:
// 1.  Student ka name print karein.
// 2.  Student ka third subject print karein.
// 3.  Math ke marks print karein.
// 4.  Computer ke marks update karein.
// 5.  Subjects array mein Biology add karein.
// 6.  Physics subject remove karein.
// 7.  Marks object mein chemistry property add karein.
// 8.  Student ki complete information print karein.
// JavaScript Objects Assignment  |  Sir Jaffar  |  Page 6;


// Assignment 4: School Management System

// var student = {
//     name: "Ahmed",
//     class: 10,
//     subjects: ["English", "Math", "Computer", "Physics"],
//     marks: {
//         english: 80,
//         math: 90,
//         computer: 95,
//         physics: 75
//     }
// }
// student.marks.chemistry = 100;
// student.subjects[0] = 'Biology'
// student.marks.computer= 99;
// student.subjects.pop()
// console.log(student.marks);
// console.log(student.name);
// console.log(student.marks.math);
// console.log(student.subjects[2]);
// console.log(student);



// Assignment 5: Shopping Cart

// Ek shopping cart object banayein:
// Tasks:
// 1.  Customer ka name print karein.
// 2.  First product ka name print karein.
// 3.  Second product ki price print karein.
// 4.  Monitor ki quantity update karein.
// 5.  Cart mein ek new product add karein.
// 6.  Loop use karke saare products ke names print karein.
// 7.  Har product ki total price calculate karein (price * quantity).
// 8.  Complete cart ka total bill calculate karein.

// Assignment 5: Shopping Cart

// var cart = {
//     customerName: "Jaffar",
//     products: [
//         {
//             name: "Keyboard",
//             price: 200,
//             quantity: 2
//         },
//         {
//             name: "Mouse",
//             price: 100,
//             quantity: 3
//         },
//         {
//             name: "Monitor",
//             price: 300,
//             quantity: 1
//         }
//     ]
// }



// console.log(cart.customerName);
// console.log(cart.products[0].name);
// console.log(cart.products[1].price);
// cart.products[2].quantity = 2
// cart.products[3] = {
//     name: "HeadPhone",
//     price: 200,
//     quantity: 2
// }


// for(var i = 0; i<cart.products.length; i++){
//     console.log(cart.products[i].name);

// }

// var total =0;
// for(var i = 0; i<cart.products.length; i++){
//       console.log(cart.products[i].name,"Total Price:=",cart.products[i].price * cart.products[i].quantity);
//      total +=  cart.products[i].price * cart.products[i].quantity
// }
// console.log(total);

// console.log(cart);

// Assignment 6: Employee Management
// Tasks:
// 1.  Employee ka naam aur department print karein.
// 2.  Employee ka city print karein.
// 3.  Salary 10% increase karein.
// 4.  Skills mein React add karein.
// 5.  Country update karein.
// 6.  Employee ki complete details display karein.

// var employee = {
//     name: "Usman",
//     department: "IT",
//     salary: 80000,
//     address: {
//         city: "Karachi",
//         country: "Pakistan"
//     },
//     skills: ["HTML", "CSS", "JavaScript"]
// }

// console.log("empoloyee Name", employee.name);
// console.log("empoloyee city", employee.address.city);
// var increase = employee.salary *10 / 100
// console.log(increase);
// employee.salary += increase;
// employee.skills.push('React')
// employee.address.country = 'china'
// console.log(employee);



// Assignment 7: Bank Account System
// Ek bank account object create karein.
// Requirements:
// 1. deposit() method banayein jo balance mein amount add kare.
// 2. withdraw() method banayein jo balance se amount minus kare.
// 3. Agar balance kam ho toh withdrawal reject kare.
// 4. checkBalance() current balance return kare.
// 5. Har transaction ke baad updated balance show kare.
// Test cases:
// account.deposit(10000);
// account.withdraw(5000);
// account.checkBalance();
// account.withdraw(100000);
// Expected behavior: Insufficient balance par withdrawal nahi honi chahiye.


// Assignment 7: Bank Account System

// var account = {
//  accountHolder: "Ali",
//  balance: 50000,
//  deposit: function(amount) {
//  // Your logic here
//     return this.balance += amount
//  },
//  withdraw: function(amount) {
//  // Your logic here
//     if(this.balance < amount){
//             return "Insufficient Balance";
//         }
//         else{
//             this.balance -= amount;
//             return this.balance;
//         }
//  },
//  checkBalance: function() {
//  // Your logic here
//         return this.balance;
//  }

// }


// var deposit=account.deposit(10000);
// console.log("deposit is here ==>",deposit);
// var accounter = account.withdraw(3000);
// console.log(accounter);
// console.log("Current Balance:", account.checkBalance());
// console.log(account.withdraw(100000));


// Assignment 8: Student Result Calculator
// Requirements:
//saare subjects ke marks ka sum return kare.
//average calculate kare.
// percentage calculate kare. Assume each subject is out of 100.
// percentage ke according grade return kare.



// var student = {
//     name: "Muhammad Sufiyan",
//     scores: [80, 65, 80, 85, 90, 100],
//     getTotal: function () {
//         var sum =0;
//         for(var i =0; i<this.scores.length; i++){
//             sum += this.scores[i]
//         }
//         return sum
        
//     },
//     getAverage: function () {
//     var total = this.getTotal();
//     var average = total / this.scores.length;
//       return average;
      
        
//     },

//     getPercentage: function () {
//         var total =this.getTotal()
//         var obtained = 600;
//         var percentage =total /obtained *100
//         return percentage
//     },
//     getGrade: function () {
//         var percentage = this.getPercentage()
//         var grade;
//         if(percentage > 90){
//              grade = "A+"
//         }
//         else if(percentage >= 80){
//          grade = 'A'
//         }
//         else if(percentage >= 70){
//             grade = 'B'
//         }
//         else if(percentage >= 60 ){
//             grade = 'C'
//         }
//         else if(percentage >= 50){
//          grade = 'D'
//         }
//         else {
//             grade = 'Fail'
//         }
//         return grade
//     }

// }


// var getSum = student.getTotal()
// console.log("this is Total =>",getSum);

// var average=student.getAverage()
// console.log("this is avrage => ",average);

//   var percentage = student.getPercentage()
//   console.log("this is percentage => ",percentage);
  
//    var grade = student.getGrade()
//    console.log("this is  Grade => ",grade);
   

// // Requirements:
// // 1. User ka entered PIN verify karein.
// // 2. Correct PIN hone par balance show karein.
// // 3. Incorrect PIN hone par error show karein.
// // 4. Withdrawal se pehle PIN verify karein.
// // 5. Insufficient balance par transaction reject karein.
// // 6. User apna PIN change kar sake
// //    Ek ATM object banayein.
// // Properties:
// // • pin
// // • balance
// // • accountHolder
// var atm = {
//     accountHolder: "Ali",
//     pin: 1234,
//     balance: 50000,
//     checkPin: function(enteredPin) {
//     if(this.pin === enteredPin) {
//         return this.balance;
//     }
//     else {
//         return "Incorrect PIN";
//     }
// },
//  checkBalance: function () {
//     var verifyPin =  Number(prompt("nter you are number"))
//      if(this.pin !== verifyPin){
//         return "invalid pin"
//      }
//      else {
//         return this.balance
//      }
//  },
//  withdraw: function(){
//      var verifyPin =  Number(prompt("nter your pin"))
//      if(this.pin !== verifyPin){
//          return "invalid pin"
//         }
//     var amount =  Number(prompt("enter your amount"))
//       if(this.balance < amount){
//              return "Insufficient Balance"
//      }
//      else {
//         this.balance -= amount
//         return "Withdrawal successful! Remaining balance: " + this.balance;
//      }
//  },
//  changePin: function(){
//    var pin = Number(prompt('enter you are pin'))
//    if(this.pin !== pin){
//     return "invalid pin"
//    }
//    var newPin = Number(prompt('enter yo are pin'))
//    this.pin = newPin;
//    return "PIN changed successfully!"
//  }

// }




// // Methods:
// var checkingPin =atm.checkPin(1234)
// console.log(checkingPin);
//  var checkb = atm.checkBalance()
//  console.log(checkb);
//  var withdraMoney = atm.withdraw()
//  console.log(withdraMoney);
//  console.log(atm.changePin());
// console.log(atm.checkPin(5678));

// Requirements:

// •  Celsius ko Fahrenheit mein convert karein.
// •  Celsius ko Kelvin mein convert karein.
// •  Dono methods converted value return karein.
// Formula:


// var temperature = {
//     celsius: 30,

//     toFahrenheit: function() {
//         return (this.celsius * 9/5) + 32;
//     },

//     toKelvin: function() {
//         return this.celsius + 273.15;
//     }
// };

// console.log(temperature.toFahrenheit());
// console.log(temperature.toKelvin());



// Assignment 11: Restaurant Billing System 
// Requirements:
// 1.  Menu se product order mein add karein.
// 2.  Agar product menu mein exist nahi karta toh error show karein.
// 3.  Order mein jitne products hain unka total calculate karein.
// 4.  Total bill par discount apply karein.
// 5.  Final bill display karein.



// var restaurant = {
//     name: "Food Palace",

//     menu: [
//         { name: "Burger", price: 500 },
//         { name: "Pizza", price: 1500 },
//         { name: "Fries", price: 300 },
//         { name: "Drink", price: 150 }
//     ],

//     order: [],

//     addToOrder: function(productName) {
//         var found = false;

//         for (var i = 0; i < this.menu.length; i++) {

//             if (this.menu[i].name === productName) {

//                 this.order.push(this.menu[i]);
//                 found = true;

//                 return productName + " added to order!";
//             }
//         }

//         if (found === false) {
//             return "Product not found!";
//         }
//     },

//     calculateBill: function() {
//         var total = 0;

//         for (var i = 0; i < this.order.length; i++) {
//             total += this.order[i].price;
//         }

//         return total;
//     },

//     applyDiscount: function(percentage) {
//         var total = this.calculateBill();

//         var discount = (total * percentage) / 100;

//         var finalBill = total - discount;

//         return finalBill;
//     }
// };


// console.log(restaurant.addToOrder("Burger"));
// console.log(restaurant.addToOrder("Pizza"));
// console.log(restaurant.addToOrder("Fries"));

// console.log("Total Bill:", restaurant.calculateBill());

// console.log("Final Bill:", restaurant.applyDiscount(10));

