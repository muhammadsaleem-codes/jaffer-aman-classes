var quizQuestions = [
    {
        id: 1,
        question: "HTML stands for?",
        options: [
            "Hyper Text Markup Language",
            "Hyper Text Programming Language",
            "Hyper Text Styling Language",
            "Hyper Text Scripting Language",
        ],
        answer: "Hyper Text Markup Language"
    },
    {
        id: 2,
        question: "Which HTML tag is used to create a hyperlink?",
        options: [
            "a",
            "link",
            "href",
            "hyperlink"
        ],
        answer: "a"
    },
    {
        id: 3,
        question: "Which CSS property is used to change the text color?",
        options: [
            "font-color",
            "text-color",
            "color",
            "background-color"
        ],
        answer: "color"
    },
    {
        id: 4,
        question: "Which CSS property controls the size of text?",
        options: [
            "text-style",
            "font-size",
            "text-size",
            "font-style"
        ],
        answer: "font-size"
    },
    {
        id: 5,
        question: "Inside which HTML element do we put JavaScript?",
        options: [
            "javascript",
            "js",
            "script",
            "code"
        ],
        answer: "script"
    },
    {
        id: 6,
        question: "Which symbol is used for single-line comments in JavaScript?",
        options: [
            "//",
            "/* */",
            "#",
        ],
        answer: "//"
    },
    {
        id: 7,
        question: "Which JavaScript keyword is used to declare a variable?",
        options: [
            "var",
            "int",
            "string",
            "declare"
        ],
        answer: "var"
    },
    {
        id: 8,
        question: "Which CSS property is used to make a website responsive?",
        options: [
            "flex",
            "media-query",
            "@media",
            "responsive"
        ],
        answer: "@media"
    },
    {
        id: 9,
        question: "Which method is used to select an element by its ID in JavaScript?",
        options: [
            "getElementByClass()",
            "getElementById()",
            "querySelectorAll()",
            "selectById()"
        ],
        answer: "getElementById()"
    },
    {
        id: 10,
        question: "Which HTML attribute is used to define inline styles?",
        options: [
            "class",
            "styles",
            "style",
            "font"
        ],
        answer: "style"
    }
];

var questionElement = document.getElementById('QuestionElem');
var optionsElement = document.getElementById('optionsUiz');
var counter = document.getElementById('counter')
var nextBtn = document.getElementById('nextBtn')
var quizontainer = document.getElementById('quizontainer')
var reportedUi = document.getElementById('reportedUi')
var inedxNumber = 0;    
var wrongScore = 0;
var correctScore = 0;
function startQuiz() {
  optionsElement.innerHTML = ""
    var quizOptions = quizQuestions[inedxNumber].options;

    questionElement.innerHTML = quizQuestions[inedxNumber].question;

    for (var i = 0; i < quizOptions.length; i++) {

        optionsElement.innerHTML += `<li onClick='selectAnswers(this)'>${quizOptions[i]}</li>`;

    }
    counter.innerHTML = `${inedxNumber + 1} / ${quizQuestions.length}`
}


function nextQuiz() {
   inedxNumber++

   if(inedxNumber < quizQuestions.length){

       startQuiz()
       nextBtn.disabled = true
   }
   else {

       quizontainer.style.display = 'none'
    //    reportCard.style.display = "block"
    var reportCard = `
            <h1>Total Quiz : ${quizQuestions.length}</h1>  
        <h1>Correct Quiz:${correctScore}</h1>
        <h1>Wrong Quize:${wrongScore}</h1>
        <h1>Percentage:${(correctScore / quizQuestions.length * 100)}%</h1>`
    console.log(reportCard);
    reportedUi.innerHTML = reportCard

   
   }

}

function selectAnswers(liEmel) {
    // console.log(liEmel.innerHTML);
    var myCorrectAns = quizQuestions[inedxNumber].answer;
    // console.log(myCorrectAns);
    
    var userAns = liEmel.innerHTML
    // console.log(userAns);
    if(userAns === myCorrectAns){
        console.log("RIGHT ANS ")
        liEmel.style.backgroundColor = " rgb(9, 252, 9)"

        correctScore++
    }
    else{
        console.log("WRONG ANS")
        liEmel.style.color = "white"
        liEmel.style.backgroundColor = "red"
        wrongScore++
    }
    
    var alllists = optionsElement.children
    for(var i = 0; i<alllists.length; i++){
        // console.log(alllists[i]);
        alllists[i].style.pointerEvents = 'none'
    }
    nextBtn.disabled = false
}
