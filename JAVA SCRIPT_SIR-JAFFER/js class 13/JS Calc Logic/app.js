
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