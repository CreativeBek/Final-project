/* ==================================================
   COSMIC EXPLORER
   Final Website Interactions

   JavaScript features:
   1. Responsive mobile navigation
   2. Interactive planet information modal
   3. Five-question quiz with score and feedback
================================================== */


/* ---------- MOBILE NAVIGATION ---------- */

// Select the mobile menu button and navigation list.
const menuToggle = document.getElementById("menu-toggle");
const navigationLinks = document.getElementById("nav-links");
const navigationAnchors = document.querySelectorAll(".nav-links a");

/**
 * Opens or closes the mobile navigation menu.
 */
function toggleMobileMenu() {
    const menuIsOpen = navigationLinks.classList.toggle("open");

    menuToggle.classList.toggle("active", menuIsOpen);

    menuToggle.setAttribute(
        "aria-expanded",
        String(menuIsOpen)
    );

    menuToggle.setAttribute(
        "aria-label",
        menuIsOpen
            ? "Close navigation menu"
            : "Open navigation menu"
    );
}

// Open or close the menu when the menu button is clicked.
menuToggle.addEventListener("click", toggleMobileMenu);

// Close the mobile menu after a navigation link is selected.
navigationAnchors.forEach(function (link) {
    link.addEventListener("click", function () {
        navigationLinks.classList.remove("open");
        menuToggle.classList.remove("active");

        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );
    });
});


/* ---------- PLANET INFORMATION MODAL ---------- */

// Select every planet button.
const planetButtons = document.querySelectorAll(".planet-button");

// Select modal elements.
const planetModal = document.getElementById("planet-modal");
const closeModalButton = document.getElementById("close-modal");

const modalTitle = document.getElementById("modal-title");
const modalDescription = document.getElementById(
    "modal-description"
);
const modalType = document.getElementById("modal-type");
const modalDistance = document.getElementById(
    "modal-distance"
);
const modalTemperature = document.getElementById(
    "modal-temperature"
);
const modalMoons = document.getElementById("modal-moons");
const modalYear = document.getElementById("modal-year");

let lastFocusedElement = null;

/**
 * Opens the planet modal and fills it with the
 * information stored inside the selected button.
 *
 * @param {HTMLButtonElement} button
 */
function openPlanetModal(button) {
    lastFocusedElement = button;

    modalTitle.textContent = button.dataset.planet;
    modalDescription.textContent = button.dataset.fact;
    modalType.textContent = button.dataset.type;
    modalDistance.textContent = button.dataset.distance;
    modalTemperature.textContent =
        button.dataset.temperature;
    modalMoons.textContent = button.dataset.moons;
    modalYear.textContent = button.dataset.year;

    planetModal.hidden = false;

    // Prevent the page from scrolling behind the modal.
    document.body.style.overflow = "hidden";

    // Move keyboard focus to the close button.
    closeModalButton.focus();
}

/**
 * Closes the planet modal and returns keyboard focus
 * to the button that originally opened it.
 */
function closePlanetModal() {
    planetModal.hidden = true;
    document.body.style.overflow = "";

    if (lastFocusedElement) {
        lastFocusedElement.focus();
    }
}

// Add a click listener to each planet button.
planetButtons.forEach(function (button) {
    button.addEventListener("click", function () {
        openPlanetModal(button);
    });
});

// Close the modal with the X button.
closeModalButton.addEventListener(
    "click",
    closePlanetModal
);

// Close the modal when the dark background is clicked.
planetModal.addEventListener("click", function (event) {
    if (event.target === planetModal) {
        closePlanetModal();
    }
});

// Close the modal with the Escape key.
document.addEventListener("keydown", function (event) {
    if (
        event.key === "Escape" &&
        planetModal.hidden === false
    ) {
        closePlanetModal();
    }
});


/* ---------- INTERACTIVE SPACE QUIZ ---------- */

// Quiz questions are stored inside an array of objects.
const quizQuestions = [
    {
        question: "Which planet is known as the Red Planet?",
        answers: ["Venus", "Mars", "Jupiter"],
        correctAnswer: "Mars",
        explanation:
            "Correct! Mars appears red because iron minerals in its soil have rusted."
    },
    {
        question: "Which planet is the largest in our solar system?",
        answers: ["Earth", "Saturn", "Jupiter"],
        correctAnswer: "Jupiter",
        explanation:
            "Correct! Jupiter is the largest planet in our solar system."
    },
    {
        question: "Which planet is famous for its visible rings?",
        answers: ["Mercury", "Saturn", "Neptune"],
        correctAnswer: "Saturn",
        explanation:
            "Correct! Saturn is best known for its large and bright ring system."
    },
    {
        question: "Which planet is closest to the Sun?",
        answers: ["Mercury", "Venus", "Mars"],
        correctAnswer: "Mercury",
        explanation:
            "Correct! Mercury is the first planet from the Sun."
    },
    {
        question:
            "Which planet is currently known to support life?",
        answers: ["Earth", "Uranus", "Venus"],
        correctAnswer: "Earth",
        explanation:
            "Correct! Earth is the only planet currently known to support life."
    }
];

// Select quiz interface elements.
const questionProgress = document.getElementById(
    "question-progress"
);
const scoreDisplay = document.getElementById(
    "score-display"
);
const progressBar = document.getElementById("progress-bar");
const questionText = document.getElementById(
    "question-text"
);
const answerOptions = document.getElementById(
    "answer-options"
);
const quizFeedback = document.getElementById(
    "quiz-feedback"
);
const nextQuestionButton = document.getElementById(
    "next-question"
);

const quizContent = document.getElementById("quiz-content");
const quizResults = document.getElementById("quiz-results");
const finalScore = document.getElementById("final-score");
const finalMessage = document.getElementById(
    "final-message"
);
const resultIcon = document.getElementById("result-icon");
const restartQuizButton = document.getElementById(
    "restart-quiz"
);

// Variables store the current quiz state.
let currentQuestionIndex = 0;
let score = 0;
let answerSelected = false;

/**
 * Displays the current quiz question and answer options.
 */
function displayQuestion() {
    answerSelected = false;

    const currentQuestion =
        quizQuestions[currentQuestionIndex];

    questionProgress.textContent =
        `Question ${currentQuestionIndex + 1} of ` +
        `${quizQuestions.length}`;

    scoreDisplay.textContent = `Score: ${score}`;

    const progressPercentage =
        ((currentQuestionIndex + 1) /
            quizQuestions.length) *
        100;

    progressBar.style.width = `${progressPercentage}%`;

    questionText.textContent = currentQuestion.question;

    // Remove answer buttons from the previous question.
    answerOptions.innerHTML = "";

    quizFeedback.textContent = "";
    quizFeedback.className = "quiz-feedback";

    nextQuestionButton.hidden = true;

    // Create a button for each possible answer.
    currentQuestion.answers.forEach(function (answer) {
        const answerButton =
            document.createElement("button");

        answerButton.type = "button";
        answerButton.className = "answer-button";
        answerButton.textContent = answer;

        answerButton.addEventListener(
            "click",
            function () {
                checkAnswer(answer, answerButton);
            }
        );

        answerOptions.appendChild(answerButton);
    });
}

/**
 * Checks the selected answer, updates the score,
 * and provides visible success or failure feedback.
 *
 * @param {string} selectedAnswer
 * @param {HTMLButtonElement} selectedButton
 */
function checkAnswer(selectedAnswer, selectedButton) {
    if (answerSelected) {
        return;
    }

    answerSelected = true;

    const currentQuestion =
        quizQuestions[currentQuestionIndex];

    const answerButtons =
        answerOptions.querySelectorAll(".answer-button");

    // Disable every answer after one choice is made.
    answerButtons.forEach(function (button) {
        button.disabled = true;

        if (
            button.textContent ===
            currentQuestion.correctAnswer
        ) {
            button.classList.add("correct-answer");
        }
    });

    if (
        selectedAnswer === currentQuestion.correctAnswer
    ) {
        score += 1;

        selectedButton.classList.add("correct-answer");

        quizFeedback.textContent =
            currentQuestion.explanation;

        quizFeedback.classList.add("success");
    } else {
        selectedButton.classList.add("wrong-answer");

        quizFeedback.textContent =
            `Not quite. The correct answer is ` +
            `${currentQuestion.correctAnswer}.`;

        quizFeedback.classList.add("failure");
    }

    scoreDisplay.textContent = `Score: ${score}`;

    if (
        currentQuestionIndex ===
        quizQuestions.length - 1
    ) {
        nextQuestionButton.textContent = "View Results";
    } else {
        nextQuestionButton.textContent = "Next Question";
    }

    nextQuestionButton.hidden = false;
    nextQuestionButton.focus();
}

/**
 * Displays the final score and a message based on
 * the user's quiz performance.
 */
function displayQuizResults() {
    quizContent.hidden = true;
    quizResults.hidden = false;

    finalScore.textContent =
        `You answered ${score} out of ` +
        `${quizQuestions.length} questions correctly.`;

    if (score === quizQuestions.length) {
        resultIcon.textContent = "🌟";

        finalMessage.textContent =
            "Perfect score! You are a true cosmic expert.";
    } else if (score >= 3) {
        resultIcon.textContent = "🚀";

        finalMessage.textContent =
            "Great work! Your space mission was a success.";
    } else {
        resultIcon.textContent = "🛰️";

        finalMessage.textContent =
            "Good attempt! Explore the planets again and retry the mission.";
    }

    progressBar.style.width = "100%";

    restartQuizButton.focus();
}

/**
 * Moves to the next question or displays the final
 * result after the last question.
 */
function moveToNextQuestion() {
    if (
        currentQuestionIndex <
        quizQuestions.length - 1
    ) {
        currentQuestionIndex += 1;
        displayQuestion();
    } else {
        displayQuizResults();
    }
}

/**
 * Resets every quiz variable and starts again.
 */
function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    answerSelected = false;

    quizResults.hidden = true;
    quizContent.hidden = false;

    displayQuestion();

    questionText.focus();
}

// Move forward when the Next Question button is clicked.
nextQuestionButton.addEventListener(
    "click",
    moveToNextQuestion
);

// Restart the quiz when Try Again is clicked.
restartQuizButton.addEventListener(
    "click",
    restartQuiz
);

// Display the first question when the page loads.
displayQuestion();
