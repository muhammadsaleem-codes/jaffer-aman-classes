// function passwordvisibilty() {
//     var inputPassword = document.getElementById('input-password')
//     var btn = document.getElementById('btn')
//     if(inputPassword.type == "password"){
//         inputPassword.type = "text"
//       btn.innerHTML = "hide Password"
//     }

//     else {
//         inputPassword.type = "password"
//     btn.innerHTML ="show password"
//     }
    
// }

// function imghendle(flag) {
//     var img1 = document.getElementById('img1')
//     var heading1 = document.getElementById('heading1')
//     var heading2=  document.getElementById('heading2')
//     if(flag == "leave"){
//         img1.src= "./imges/img-car2.jpg"
//         heading1.innerHTML = "bugati"
//         heading2.innerHTML = "$20k"
//     }
//     else {
//         img1.src = "./imges/img-car1.jpg"
//          heading1.innerHTML = "laburgani"
//         heading2.innerHTML = "$10k"
//     }
// }


function changeClassNames() {
    var heading = document.getElementById('heading')
    heading.className += ' border'
}