// function student() {
//     var heading = document.getElementById('heading')
//     heading.innerHTML = 'add Friend'
// }

// function students() {
//     var heading = document.getElementById('heading')
//     heading.innerHTML = "remove Friend "
    
// }



// function reisterArray() {
//     var createArray = []
//     var input = document.getElementById('userName')
//     var myheading = document.getElementById('myheading') 
//     createArray.push(input.value)
//     for(var i = 0; i< createArray.length; i++){
//          myheading.innerHTML  += "<h1>"+createArray[i] +"</h1>"
//     }
    
// }


function calculater(val) {
    var input= document.getElementById('input');
       input.value += val 
}

function myCalC(val){
    var input = document.getElementById('input');
    if(val == "=" && input.value != ""){
        input.value = eval(input.value);
    }
}
function allClear(val) {
    var input = document.getElementById('input');
      input.value = val
      if(val == "AC"){
     input.value = ""
      }
}

function oneClear(val) {
    var input = document.getElementById('input');
    
    if(val == 'C'){
   input.value =  input.value.slice(0, -1)
      
    }
}

