function myCalCulate(MybtnValue) {
    var userValue= document.getElementById("myCalC")
    var calinput= userValue.value
    if(MybtnValue =="="){
        var result=eval(calinput);
        userValue.value=result
    }
    
    else if (MybtnValue=="del"){
       userValue.value = userValue.value.slice(0, -1);

    }
    else if(MybtnValue=="C"){
        userValue.value=" "
    }

    else {
        userValue.value +=MybtnValue
    }
       
}