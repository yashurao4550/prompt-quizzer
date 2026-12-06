// Web Dev I - Lab Assignment 4
// Prompt Quizzer - A Quiz Game

const quizQuestions = [
    { question: "Which language is used to add interactivity to web pages?", answer: "javascript" },
    { question: "Which HTML tag is used to create a hyperlink?", answer: "a" },
    { question: "Which CSS property changes the text color?", answer: "color" },
    { question: "Which keyword declares a block-scoped variable in JavaScript?", answer: "let" },
    { question: "Which method converts a string to lowercase?", answer: "tolowercase" },
    { question: "Which symbol is used for a single-line comment in JavaScript?", answer: "//" },
    { question: "Which method removes whitespace from both ends of a string?", answer: "trim" },
    { question: "Which browser function displays a message in a dialog box?", answer: "alert" }
];

function runQuiz() {
    let score = 0; // Initialize score

    for (let i = 0; i < quizQuestions.length; i++) {
        const userAnswer = prompt(
            `Question ${i + 1} of ${quizQuestions.length}:\n${quizQuestions[i].question}`
        );

        // Normalize input; an empty string is used if the user presses Cancel
        const normalizedAnswer = (userAnswer || "").toLowerCase().trim();

        if (normalizedAnswer === quizQuestions[i].answer.toLowerCase().trim()) {
            score++;
            alert("Correct! Well done.");
        } else {
            alert(`Incorrect. The correct answer is: ${quizQuestions[i].answer}`);
        }
    }

    alert(`Quiz Over! Your final score is ${score} out of ${quizQuestions.length}.`);
}

runQuiz();
