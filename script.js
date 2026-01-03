let currentQuestionIndex = 0;
let score = 0;

const questionElement = document.getElementById("question");
const optionsElement = document.getElementById("options");
const nextButton = document.getElementById("next-btn");
const resultElement = document.getElementById("result");

function loadQuestion() {
    const currentQuestion = questions[currentQuestionIndex];
    questionElement.textContent = currentQuestion.question;
    optionsElement.innerHTML = "";

    currentQuestion.options.forEach(option => {
        const button = document.createElement("button");
        button.textContent = option;
        button.addEventListener("click", () => selectAnswer(option));
        optionsElement.appendChild(button);
    });
}

function selectAnswer(selected) {
    const correct = questions[currentQuestionIndex].answer;
    if (selected === correct) {
        score++;
    }
    nextButton.style.display = "block";
}

nextButton.addEventListener("click", () => {
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
        nextButton.style.display = "none";
    } else {
        showResult();
    }
});

function showResult() {
    questionElement.classList.add("hide");
    optionsElement.classList.add("hide");
    nextButton.classList.add("hide");
    resultElement.classList.remove("hide");
    resultElement.textContent = `Congratulations! Your score 😍✨: ${score} / ${questions.length}`;
}

loadQuestion();
nextButton.style.display = "none";