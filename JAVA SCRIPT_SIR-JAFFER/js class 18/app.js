// var btn =  document.getElementById('btn')
// btn.setAttribute("type", "submit");
// console.log(btn.hasAttribute("type"));
// console.log(btn);


function createLis(){
    var input = document.getElementById('input')
    var unoderList = document.getElementById('unoderList')
    var createElem = document.createElement('li')
    unoderList.appendChild(createElem)
    createElem.innerHTML = input.value;
    input.value = ''

}