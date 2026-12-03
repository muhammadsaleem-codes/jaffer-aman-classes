// // var parent = document.getElementById('parent')

// // var child = parent.document.getElementsByTagName("h1")
// // console.log(child);

//  var dom = document;
//  var h1 = dom.children[0].children[1].children[4].children[1]
//  h1.innerHTML="this is me learning dom "
//  h1.style.color = "green";
// console.log(h1);



// function add() {
//      var num1 =  12;
//      var num2 = 12;
//      return num1 + num2    
// }
//  var sum =add()

// console.log(sum);


// var numbersArray = [12, 23, 34, 56, 67, 78,];

// var sum = 0;
// for(var i = 0;  i< numbersArray.length; i++){
//     sum += numbersArray[i]
// }



// console.log(sum);








function shwoPassword(){
    var input = document.getElementById('input')
    var eye = document.getElementById('eye')
   if(input.type =="password"){
    input.type = "text"
    eye.classList.remove("fa-eye-slash");
    eye.classList.add("fa-eye");
   } 
   else{
    input.type = "password"
    eye.classList.remove("fa-eye-slash");
    eye.classList.add("fa-eye-slash");
   }
}
