const readline = require('readline');

// Animal trivia questions array
const questions = [
    {
        question: "Which animal is known as the king of the jungle?",
        options: ["A. Lion", "B. Tiger", "C. Elephant", "D. Bear"],
        answer: "A"
    },
    {
        question: "Which animal can fly?",
        options: ["A. Dog", "B. Cat", "C. Bird", "D. Fish"],
        answer: "C"
    },
    {
        question: "Which animal gives us milk?",
        options: ["A. Cow", "B. Lion", "C. Tiger", "D. Elephant"],
        answer: "A"
    },
    {
        question: "Which animal lives in water?",
        options: ["A. Cat", "B. Dog", "C. Fish", "D. Rabbit"],
        answer: "C"
    },
    {
        question: "Which animal has a long trunk?",
        options: ["A. Giraffe", "B. Elephant", "C. Zebra", "D. Monkey"],
        answer: "B"
    }
];

// Game variables
let score = 0;
let currentQuestion = 0;
let timeLeft = 10; // 10 seconds per question
let timer;

// Create interface for user input
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Function to show question
function showQuestion() {
    if (currentQuestion >= questions.length) {
        endGame();
        return;
    }
    
    const q = questions[currentQuestion];
    
    console.log("\n" + "=".repeat(40));
    console.log(`Question ${currentQuestion + 1} of ${questions.length}`);
    console.log("=".repeat(40));
    console.log(q.question);
    q.options.forEach(option => console.log(option));
    console.log("=".repeat(40));
    
    // Start timer
    startTimer();
    
    // Ask for answer
    rl.question("Enter A, B, C, or D: ", (answer) => {
        clearInterval(timer);
        checkAnswer(answer.toUpperCase());
    });
}

// Timer function
function startTimer() {
    timeLeft = 10;
    console.log(`⏰ Time: ${timeLeft}s`);
    
    timer = setInterval(() => {
        timeLeft--;
        if (timeLeft <= 0) {
            clearInterval(timer);
            console.log("\n⏰ Time's up!");
            checkAnswer("");
        }
    }, 1000);
}

// Check answer function
function checkAnswer(userAnswer) {
    const correctAnswer = questions[currentQuestion].answer;
    
    if (userAnswer === correctAnswer) {
        console.log("✅ Correct!");
        score++;
    } else {
        console.log(`❌ Wrong! Correct answer: ${correctAnswer}`);
    }
    
    console.log(`Score: ${score}/${currentQuestion + 1}`);
    
    currentQuestion++;
    
    // Next question after 1.5 seconds
    setTimeout(showQuestion, 1500);
}

// End game function
function endGame() {
    console.log("\n" + "=".repeat(40));
    console.log("🎮 GAME OVER!");
    console.log("=".repeat(40));
    console.log(`Final Score: ${score}/${questions.length}`);
    
    // Calculate percentage
    const percentage = (score / questions.length) * 100;
    console.log(`Percentage: ${Math.round(percentage)}%`);
    
    // Feedback
    if (percentage === 100) {
        console.log("🏆 Perfect! Animal expert!");
    } else if (percentage >= 60) {
        console.log("👍 Good job!");
    } else {
        console.log("🐾 Keep learning!");
    }
    
    // Using array iteration methods 
    console.log("\n" + "=".repeat(40));
    console.log("📊 Game Statistics:");
    
    // Using map() - array iteration method
    const questionTexts = questions.map(q => q.question.split(" ")[0]);
    console.log("First word of each question:");
    questionTexts.forEach((word, i) => console.log(`Q${i+1}: ${word}`));
    
    // Using filter() 
    const correctQuestions = questions.filter((q, i) => {
        // Simulate checking - in real game would track each answer
        return i < score; // Just for demonstration
    });
    console.log(`\nYou got ${correctQuestions.length} questions correct`);
    
    console.log("=".repeat(40));
    rl.close();
}

// Start function
function startGame() {
    console.log("\n" + "*".repeat(40));
    console.log("🐯 WELCOME TO ANIMAL TRIVIA CLI! 🐘");
    console.log("*".repeat(40));
    console.log("You have 10 seconds per question.");
    console.log("Answer with A, B, C, or D.");
    console.log("Good luck!\n");
    
    // Wait 2 seconds to start
    setTimeout(showQuestion, 2000);
}

// Start the game
startGame();