var input = document.getElementById('input')
function calculater(val){
    input.value += val
}


function  myCalculater(val) {
      if(val === "=" && input.value !== ""){
     input.value = eval(input.value)
      }
}

function clearOne(val){
    if(val === "C"){
        input.value = input.value.slice(0, -1)
    }
}

function clearAll(val){
if(val === "AC"){
    input.value = ""
}
    
}