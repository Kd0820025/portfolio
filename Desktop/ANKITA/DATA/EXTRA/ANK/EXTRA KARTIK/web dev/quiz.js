const questions = [
    {
        question: "Which is the best character in one piece",
        answers: [
            { text: "shanks", correct: true},
            { text: "luffy", correct: false},
            { text: "shirohige", correct: false},
            { text: "kurohiege", correct: false},

        ]
    },
    {
         question: "Which is the worst character in one piece",
        answers: [
            { text: "shanks", correct: false},
            { text: "luffy", correct: false},
            { text: "shirohige", correct: false},
            { text: "kurohiege", correct: true},

        ]
    },
    {
     question: "Which is the main character in one piece",
        answers: [
            { text: "shanks", correct: false},
            { text: "luffy", correct: true},
            { text: "shirohige", correct: false},
            { text: "kurohiege", correct: false},

        ]
    },
        {
     question: "Which is the legendary character in one piece",
        answers: [
            { text: "shanks", correct: false},
            { text: "luffy", correct: false},
            { text: "shirohige", correct: true},
            { text: "kurohiege", correct: false},

        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currenQuestionIndex = 0;
score = 0;

function startQuiz() {
    currenQuestionIndex = 0;
    score = 0;
nextButton.innerHTML = "Next";
showQuestion();
}

function showQuestion() {
    resetState();
    let currenQuestion = questions[currenQuestionIndex];
    let questionNo = currenQuestionIndex + 1;
    questionElement.innerHTML = questionNo + ". " + currenQuestion.question;

    currenQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    });
}

function resetState(){
    nextButton.style.display = "none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function showscore(){
    resetState();
    questionElement.innerHTML = `you scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

function handleNextButton(){
    currenQuestionIndex++;
    if(currenQuestionIndex < questions.length){
        showQuestion();
    }else{
        showscore();
    }
}

nextButton.addEventListener("click", ()=>{
    if(currenQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
});

startQuiz();
