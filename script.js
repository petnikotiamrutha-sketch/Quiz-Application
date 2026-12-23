
const questions = [
    {
        question: "Which language is used for web page structure?",
        options: ["Python", "HTML", "Java", "C++"],
        answer: "HTML"
    },
    {
        question: "Which company developed Java?",
        options: ["Microsoft", "Google", "Sun Microsystems", "Apple"],
        answer: "Sun Microsystems"
    },
    {
        question: "What does CSS stand for?",
        options: [
            "Computer Style Sheets",
            "Cascading Style Sheets",
            "Creative Style System",
            "Colorful Style Sheets"
        ],
        answer: "Cascading Style Sheets"
    },
    {
        question: "Which symbol is used for comments in JavaScript?",
        options: ["//", "##", "<!-- -->", "**"],
        answer: "//"
    },
    {
        question: "Which is a JavaScript data type?",
        options: ["Number", "Color", "Screen", "Design"],
        answer: "Number"
    },
    {
        question: "Which HTML tag creates a hyperlink?",
        options: ["<p>", "<a>", "<h1>", "<div>"],
        answer: "<a>"
    },
    {
        question: "Which method displays a message in the console?",
        options: ["print()", "echo()", "console.log()", "display()"],
        answer: "console.log()"
    },
    {
        question: "Which keyword declares a variable in JavaScript?",
        options: ["var", "int", "string", "define"],
        answer: "var"
    },
    {
        question: "Which property changes text color in CSS?",
        options: ["font-size", "background", "color", "border"],
        answer: "color"
    },
    {
        question: "Which HTML tag creates a paragraph?",
        options: ["<h1>", "<p>", "<br>", "<img>"],
        answer: "<p>"
    }
];

let currentQuestion = 0;
let score = 0;
let timeLeft = 60;
let timer;
let answered = false;

function startQuiz() {
    currentQuestion = 0;
    score = 0;
    timeLeft = 60;

    document.getElementById("start-screen").classList.add("hidden");
    document.getElementById("result-screen").classList.add("hidden");
    document.getElementById("quiz-screen").classList.remove("hidden");

    showQuestion();

    clearInterval(timer);
    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("timer").textContent =
            `Time: ${timeLeft}s`;

        if (timeLeft <= 0) {
            clearInterval(timer);
            showResult();
        }
    }, 1000);
}

function showQuestion() {
    answered = false;

    const q = questions[currentQuestion];

    document.getElementById("question-number").textContent =
        `Question ${currentQuestion + 1}/${questions.length}`;

    document.getElementById("question").textContent = q.question;

    document.getElementById("progress-bar").style.width =
        `${(currentQuestion / questions.length) * 100}%`;

    const optionsDiv = document.getElementById("options");
    optionsDiv.innerHTML = "";

    q.options.forEach(option => {
        const button = document.createElement("button");
        button.className = "option";
        button.textContent = option;

        button.onclick = () => selectAnswer(button, option);

        optionsDiv.appendChild(button);
    });

    document.getElementById("next-btn").textContent =
        currentQuestion === questions.length - 1
            ? "Finish Quiz"
            : "Next Question";

    document.getElementById("next-btn").disabled = true;
}

function selectAnswer(button, selected) {
    if (answered) return;

    answered = true;

    const correctAnswer = questions[currentQuestion].answer;
    const buttons = document.querySelectorAll(".option");

    buttons.forEach(btn => {
        btn.disabled = true;

        if (btn.textContent === correctAnswer) {
            btn.classList.add("correct");
        }
    });

    if (selected === correctAnswer) {
        score++;
    } else {
        button.classList.add("wrong");
    }

    document.getElementById("next-btn").disabled = false;
}

function nextQuestion() {
    if (!answered) return;

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    clearInterval(timer);

    document.getElementById("quiz-screen").classList.add("hidden");
    document.getElementById("result-screen").classList.remove("hidden");

    document.getElementById("progress-bar").style.width = "100%";

    document.getElementById("score").textContent =
        `Your Score: ${score}/${questions.length}`;

    document.getElementById("message").textContent =
        score >= 8 ? "Excellent work! 🌟" :
        score >= 5 ? "Good job! Keep learning! 👍" :
        "Keep practicing! You can do it! 💪";
}

function restartQuiz() {
    startQuiz();
}
