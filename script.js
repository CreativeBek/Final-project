// PLANET MODAL INTERACTION

const planetButtons = document.querySelectorAll(".planet-button");

const modal = document.getElementById("planet-modal");

const modalTitle = document.getElementById("modal-title");

const modalFact = document.getElementById("modal-fact");

const closeModal = document.getElementById("close-modal");


planetButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const planetName = button.dataset.planet;

        const planetFact = button.dataset.fact;

        modalTitle.textContent = planetName;

        modalFact.textContent = planetFact;

        modal.style.display = "flex";

    });

});


closeModal.addEventListener("click", function() {

    modal.style.display = "none";

});


modal.addEventListener("click", function(event) {

    if (event.target === modal) {

        modal.style.display = "none";

    }

});


// QUIZ INTERACTION

const answerButtons = document.querySelectorAll(".answer-button");

const quizResult = document.getElementById("quiz-result");


answerButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const answer = button.dataset.answer;

        if (answer === "correct") {

            quizResult.textContent =
                "Correct! Mars is known as the Red Planet. 🚀";

        } else {

            quizResult.textContent =
                "Not quite! Try another answer.";

        }

    });

});
