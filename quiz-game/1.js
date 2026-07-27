"use strict";
const readline = require('readline-sync');
// map()
// find()
// reduce()
// sort()
// destructuring
// random numbers

let questions = [
  {
    id: 1372830463,
    question: "Capital of France?",
    options: ["London", "Paris", "Berlin", "Madrid"],
    answer: 2,
  },
  {
    id: 2750374815,
    question: "2 + 2?",
    options: ["3", "4", "5", "6"],
    answer: 2,
  },
  {
    id: 3163850254,
    question: "Capital of Indonesia?",
    options: ["London", "Paris", "Jakarta", "Madrid"],
    answer: 3,
  },
  {
    id: 4057299471,
    question: "2 - 22?",
    options: ["3", "4", "5", "20"],
    answer: 4,
  },
];

let tempScoreBoard = [];

function startQuiz() {
  tempScoreBoard = [];
  for (let i = 0; i < questions.length; i++) {
    console.log(`Question ${i+1}`);
    console.log(`${questions[i].question}`);
    console.log('');
    console.log(`1. ${questions[i].options[0]}`);
    console.log(`2. ${questions[i].options[1]}`);
    console.log(`3. ${questions[i].options[2]}`);
    console.log(`4. ${questions[i].options[3]}`);
    console.log('');
    const answer = Number.parseInt(readline.question('Your answer: '), 10);
    console.log(`${answer === questions[i].answer? 'Correct!':'False!'}`);
    console.log('');
    answer === questions[i].answer? tempScoreBoard.push({id : questions[i].id, result : true}):tempScoreBoard.push({id : questions[i].id, result : false});
  }
}

function showScore() {
  // console.log(tempScoreBoard);
  const rightScore = tempScoreBoard.reduce((sum, score) => { return score.result === true ? sum + 1 : sum }, 0);
  console.log(`You answered ${rightScore} out of ${tempScoreBoard.length} questions correctly.`);
}

function addQuestion(question, option1, option2, option3, option4, answer) {
  questions.push({
    id: ((questions.length + 1) * 1e9) + Math.trunc(Math.random() * 1e9),
    question,
    options: [option1, option2, option3, option4],
    answer,
  },)
  // console.log(questions);
}

function shuffleQuestion() {
  questions.sort(() => Math.random() - 0.5);
  // console.log(questions);
}

while (true) {
  console.log('1 Start Quiz');
  console.log('2 Show Score');
  console.log('3 Add Question');
  console.log('4 Shuffle Questions');
  console.log('5 Exit');
  const menuOption = Number.parseInt(readline.question('Choose option: '), 10);

  if (menuOption === 1) {         // 1 Start Quiz
    console.log('');
    startQuiz();
    console.log('Your quiz are over!');
  } else if (menuOption === 2) {  // 2 Show Score
    showScore();
    console.log('');
  } else if (menuOption === 3) {  // 3 Add Question
    const question = readline.question('Enter question: ');
    const option1 = readline.question('Option 1: ');
    const option2 = readline.question('Option 2: ');
    const option3 = readline.question('Option 3: ');
    const option4 = readline.question('Option 4: ');
    let correctAnswer = 0;
    while(correctAnswer < 1 || correctAnswer > 4) {
      correctAnswer = Number.parseInt(readline.question('Correct answer(1-4): '), 10);
      if (correctAnswer < 1 || correctAnswer > 4) {
        console.log('Type the right option!');
        continue;
      }
    }
    addQuestion(question, option1, option2, option3, option4, correctAnswer);
    console.log('');
    console.log('New question added!');
    console.log('');
  } else if (menuOption === 4) {  // 4 Shuffle Questions
    shuffleQuestion();
    console.log('Question shuffled');
    console.log('');
  } else if (menuOption === 5) {  // 5 Exit
    console.log('Bye-bye!');
    break;
  }
}