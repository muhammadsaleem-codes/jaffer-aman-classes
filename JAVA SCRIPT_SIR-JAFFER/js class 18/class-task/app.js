// Part 1: DOM Selection & Traversing
// Easy Level
// Task 1: DOM Selection
// Neeche diye gaye HTML ko use karein:
// <div id="container">
//  <h1 id="heading">Hello Students</h1>
//  <p id="para">Welcome to JavaScript</p>
//  <button id="btn">Click Me</button>
// </div>
// Questions:
// 1. getElementById() se heading select karein.
// 2. Heading ka text console mein print karein.
// 3. Paragraph select karein aur uska text change karein.
// 4. Heading ka color red karein.
// 5. Button ka background color blue karein.


// var heading = document.getElementById('heading')
// var para = document.getElementById('para')
// var btn = document.getElementById('btn')
// btn.style.background = "blue"
// heading.style.color= 'red'
// para.innerHTML = "this was a para"
// console.log(heading.innerHTML)
// console.log(para.innerHTML);



// Q = 2

// Task 2: DOM Traversing
// <div id="parent">
//  <p id="child1">Child 1</p>
//  <p id="child2">Child 2</p>
//  <p id="child3">Child 3</p>
// </div>
// Questions:
// 1. Parent element ko select karein.
// 2. Parent ka first child find karein.
// 3. Parent ka last child find karein.
// 4. Parent ke total children count karein.
// 5. Child 1 ka next sibling find karein.
// 6. Child 3 ka previous sibling find karein.
// 7. Child 2 ka parent find karein.
// 8. Child 3 ka next sibling console mein print karein. Output kya hoga?
// Tip: Output check karne ke liye console.log() use karein aur browser mein F12 dabakar
// Console tab kholein.


// var parent = document.getElementById('parent');

// console.log(parent.children.length); // Number of child elements
// console.log(parent.firstElementChild); // 1st child element
// console.log(parent.lastElementChild); // Last child element
// console.log(parent.firstElementChild.nextElementSibling); // 2nd child element
// console.log(parent.previousElementSibling); // Element right before #parent
// var child2 = document.getElementById('child2');
// console.log(child2.parentElement); // The parent element (#parent)


// Q = 3;
// Part 2: Node Properties
// Practice Level
// Task 3: Node Properties
// <div id="box">
//  <h1>Hello</h1>
//  <p>JavaScript DOM</p>
// </div>
// Questions:
// 1. box ka nodeType check karein.
// 2. First element ka nodeName print karein.
// 3. childNodes aur children ka difference check karein.
// 4. firstElementChild ka nodeType print karein.
// 5. firstChild aur firstElementChild mein difference observe karein.

// var box = document.getElementById('box')
// console.log(box);
// console.log(box.firstElementChild.nodeName);
// console.log(box.nodeType);



// Q= 4
// Task 4: Attribute Manipulation
// <input type="text" id="username" placeholder="Enter Name">
// Questions:
// 1. Input ko JavaScript se select karein.
// 2. Check karein ke input mein placeholder attribute hai ya nahi.
// 3. Input ka type attribute get karein.
// 4. Placeholder change karke "Enter Your Full Name" karein.
// 5. Input ka type change karke "password" karein.
// 6. setAttribute() use karke input mein class="myInput" add karein.

// var username = document.getElementById('username')
// username.setAttribute('Class', "myInput")
// console.log(username.type);
// console.log(username.hasAttribute('placeholder'))
// username.placeholder="Enter Your Full Name"
// console.log(username);


// Part 3: Create Elements & appendChild()
// Important Practice
// Task 5: Create a Heading
// JavaScript se:
// Steps:
// 1. Ek h1 element create karein.
// 2. Usmein "Welcome to My Website" text add karein.
// 3. Uska color green karein.
// 4. Us heading ko HTML ke parent div mein append karein.
// Task 6: Create Multiple Elements
// Ek empty div banayein:
// <div id="parent"></div>
// JavaScript se:
// 1. Ek h1 create karein.
// 2. Ek paragraph create karein.
// 3. Ek input create karein.
// 4. Ek button create karein.
// 5. In sab ko appendChild() se parent div mein add karein.

// var parent = document.getElementById('parent')
// var h1Elem = document.createElement('h1')
// h1Elem.innerHTML= "Welcome to My Website"
// h1Elem.style.color= "green"
// parent.appendChild(h1Elem)
// var p = document.createElement('p')
// var input  = document.createElement('input')
// var btn = document.createElement('button')

// p.innerHTML = "this me in heading"
// input.placeholder = "enter ur Email"
// btn.innerHTML = "Submit"
// parent.appendChild(p)
// parent.appendChild(input)
// parent.appendChild(btn)

// Q = 6

// Part 4: Mini Projects
// Challenge Level
// Neeche diye gaye 3 mini projects solve karein. Isse aapke concepts properly test honge. Har
// project ke sath ek sample preview diya gaya hai (sirf idea ke liye, aapka design alag ho sakta
// hai).
// Project 1: Dynamic Profile Card
// JavaScript se ek profile card create karein jismein:
// Requirements:
// • Heading mein student ka name ho.
// • Paragraph mein student ka introduction ho.
// • Ek input field ho.
// • Ek button ho.
// • Card ko appendChild() se parent div mein add karein.
// • Card ki styling JavaScript se karein.


var main = document.getElementById('main')
var card = document.createElement('div')
card.className = "card"
var h2NameElem = document.createElement('h2')
h2NameElem.innerHTML= "M"
var headingElement = document.createComment('h1')
headingElement.innerHTMl = "Muhammad Saleem";
var paraElement =  document.createElement('p')
paraElement.innerHTML = "My Name Is Muhammad Saleem I am Learing Web and app Development:"
var inputPortFolio  =  document.createElement('input')
inputPortFolio.placeholder = "Enter Something"
  var  btnFolio = document.createElement('button')
 btnFolio.innerHTML = "Click Me"
 card.style.Height = '250px'
 card.style.width = '250px'
 card.style.display= 'flex'
 card.style.flexDirection= 'column'
 card.style.alignItems= 'center'
 card.style.justifyContent= 'center'
 card.style.boxShadow= '-1px -1px 12px white'
 card.style.background= 'rgb(215, 221, 253)'
 card.style.borderRadius= '20px'
h2NameElem.style.borderRadius= "50%"
h2NameElem.style.background= "blue"
h2NameElem.style.Height = '50px'
 h2NameElem.style.width = '50px'
 h2NameElem.style.fontSize = '40px'
 h2NameElem.style.padding = '10px'
 h2NameElem.style.color = 'white'
 h2NameElem.style.fontFamily= 'sans-serif'
 h2NameElem.style.textAlign = 'center'
 inputPortFolio.style.marginBottom ="10px"
 inputPortFolio.style.padding ="14px"
 btnFolio.style.marginBottom ="10px"
 inputPortFolio.style.border ="none"
 inputPortFolio.style.borderRadius ="10px"
 inputPortFolio.style.background ="#d0d0d4"
 btnFolio.style.padding ="16px"
 btnFolio.style.border="none"
 btnFolio.style.color="white"
 btnFolio.style.fontSize="16px"
 btnFolio.style.borderRadius ="10px"
 btnFolio.style.background ="#5d4cfa"
paraElement.style.marginLeft = "10px"
main.appendChild(card)
card.appendChild(h2NameElem)
card.appendChild(headingElement)
card.appendChild(paraElement)
card.appendChild(inputPortFolio)
card.appendChild(btnFolio)



// Q = 7


// Project 2: Dynamic Shopping List
// Requirements:
// • Ek input field banayein.
// • Ek Add Item button banayein.
// • Button click karne par input ki value se naya li create ho.
// • Naya li ul mein append ho.
// • Har new item list mein add hota rahe.


function createLis(){
    var input = document.getElementById('input')
    var unoderList = document.getElementById('unoderList')
    var createElem = document.createElement('li')
    unoderList.appendChild(createElem)
    createElem.innerHTML = input.value;
    input.value = ''
    
}