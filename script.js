const ALL_QUESTIONS = [
  { q: "Which HTML tag is used to define the largest heading?", opts: ["<h1>", "<heading>", "<h6>", "<head>"], a: 0 },
  { q: "What does CSS stand for?", opts: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"], a: 1 },
  { q: "Which property is used to change the background color in CSS?", opts: ["color", "bgcolor", "background-color", "background"], a: 2 },
  { q: "Which HTML element is used for inserting a line break?", opts: ["<break>", "<br>", "<lb>", "<line>"], a: 1 },
  { q: "In JavaScript, which keyword is used to declare a variable?", opts: ["var", "let", "const", "All of the above"], a: 3 },
  { q: "Which attribute is used in HTML to provide a unique name to an element?", opts: ["class", "id", "style", "name"], a: 1 },
  { q: "Which of the following is NOT a valid CSS unit?", opts: ["px", "em", "pt", "dp"], a: 3 },
  { q: "What does DOM stand for?", opts: ["Document Object Model", "Display Object Management", "Digital Ordinance Model", "Desktop Oriented Mode"], a: 0 },
  { q: "Which Bootstrap class is used to make an element responsive?", opts: ["img-fixed", "img-responsive", "image-fluid", "img-fluid"], a: 3 },
  { q: "Which HTML attribute is used to specify inline CSS styles?", opts: ["font", "style", "css", "design"], a: 1 },
  { q: "Which CSS property controls the text size?", opts: ["font-style", "text-size", "font-size", "text-style"], a: 2 },
  { q: "Which JavaScript method is used to write HTML output?", opts: ["document.write()", "console.log()", "window.write()", "document.output()"], a: 0 },
  { q: "Which tag is used to link an external CSS file?", opts: ["<style>", "<link>", "<script>", "<css>"], a: 1 },
  { q: "What is the default display value of a <div> element?", opts: ["inline", "block", "flex", "grid"], a: 1 },
  { q: "Which symbol is used for comments in JavaScript?", opts: ["//", "/*", "#", "<!-- -->"], a: 0 },
  { q: "Which Bootstrap class adds padding inside a container?", opts: ["p-3", "m-3", "padding-3", "pd-3"], a: 0 },
  { q: "In React, what does JSX stand for?", opts: ["JavaScript XML", "Java Syntax Extension", "JavaScript Extension", "JSON XML"], a: 0 },
  { q: "Which HTML tag is used to display a numbered list?", opts: ["<ul>", "<ol>", "<li>", "<dl>"], a: 1 },
  { q: "Which CSS property makes text bold?", opts: ["text-weight", "font-weight", "font-style", "bold"], a: 1 },
  { q: "Which JavaScript method is used to convert a string to an integer?", opts: ["parseInt()", "parseFloat()", "Number()", "String()"], a: 0 },
  { q: "Which Bootstrap class is used to create a button?", opts: ["btn", "button", "bt", "bttn"], a: 0 },
  { q: "Which tag is used to create a hyperlink in HTML?", opts: ["<link>", "<a>", "<href>", "<url>"], a: 1 },
  { q: "Which CSS property changes the text color?", opts: ["font-color", "color", "text-color", "foreground"], a: 1 },
  { q: "In JavaScript, what is the output of typeof null?", opts: ["object", "null", "undefined", "string"], a: 0 },
  { q: "Which Bootstrap class centers text?", opts: ["text-center", "text-align-center", "center-text", "align-center"], a: 0 },
  { q: "What is the root element of an HTML document?", opts: ["<html>", "<head>", "<body>", "<root>"], a: 0 },
  { q: "Which CSS property is used to change font type?", opts: ["font-family", "font-type", "font-style", "text-font"], a: 0 },
  { q: "Which JavaScript function displays a popup message?", opts: ["alert()", "message()", "popup()", "confirm()"], a: 0 },
  { q: "In Bootstrap, which class is used to create a grid row?", opts: ["row", "grid-row", "container", "line"], a: 0 },
  { q: "Which React hook is used to handle state?", opts: ["useEffect", "useState", "useRef", "useContext"], a: 1 },
  { q: "Which HTML tag is used to display an image?", opts: ["<image>", "<img>", "<src>", "<pic>"], a: 1 },
  { q: "Which CSS property controls line spacing?", opts: ["line-height", "text-height", "line-spacing", "spacing"], a: 0 },
  { q: "In JavaScript, what does '===' operator check?", opts: ["Equality of value only", "Equality of value and type", "Inequality", "Assignment"], a: 1 },
  { q: "Which Bootstrap class makes an element hidden on small screens?", opts: ["d-sm-none", "d-none-sm", "hidden-sm", "invisible-sm"], a: 0 },
  { q: "What is the correct syntax to include an external JavaScript file?", opts: ["<script src='file.js'>", "<script href='file.js'>", "<js src='file.js'>", "<link src='file.js'>"], a: 0 },
  { q: "Which CSS property is used to make corners rounded?", opts: ["border", "corner-radius", "border-radius", "radius"], a: 2 },
  { q: "Which JavaScript method removes the last element of an array?", opts: ["shift()", "pop()", "remove()", "splice()"], a: 1 },
  { q: "In Bootstrap, which class is used to make a container full width?", opts: ["container-fluid", "container-full", "container-wide", "container-100"], a: 0 },
  { q: "Which HTML tag is used to define a table row?", opts: ["<tr>", "<td>", "<table-row>", "<row>"], a: 0 },
  { q: "Which CSS property sets the space outside an element?", opts: ["padding", "margin", "border", "spacing"], a: 1 },
  { q: "Which JavaScript keyword is used to define a constant?", opts: ["var", "let", "const", "static"], a: 2 },
  { q: "Which Bootstrap class adds shadow to an element?", opts: ["shadow", "box-shadow", "shadow-sm", "shadow-lg"], a: 0 },
  { q: "In React, which method is used to render UI?", opts: ["display()", "render()", "show()", "mount()"], a: 1 },
  { q: "Which HTML element represents a navigation link section?", opts: ["<nav>", "<header>", "<section>", "<menu>"], a: 0 },
  { q: "Which CSS property defines the order of flex items?", opts: ["flex-order", "order", "item-order", "sequence"], a: 1 },
  { q: "Which JavaScript method joins array elements into a string?", opts: ["join()", "concat()", "merge()", "toString()"], a: 0 },
  { q: "In Bootstrap, which class is used for a primary button?", opts: ["btn btn-main", "btn btn-primary", "button-primary", "btn-primary"], a: 1 },
  { q: "In React, which hook is used to perform side effects?", opts: ["useState", "useEffect", "useRef", "useMemo"], a: 1 },
  { q: "Which HTML tag is used to show a tooltip when hovering over an element?", opts: ["title", "tooltip", "hover", "hint"], a: 0 },
  { q: "Which CSS property specifies how an image or video is resized to fit its container?", opts: ["object-fit", "resize", "fit-content", "background-size"], a: 0 }
];

const QUIZ_SIZE = 15;
let selectedQuestions = [];
let currentQuestionIndex = 0;
let studentAnswers = [];
let studentName = '';
let studentClass = '';

const loginContainer = document.getElementById('login-container');
const quizContainer = document.getElementById('quiz-container');
const scoreContainer = document.getElementById('score-container');

const loginForm = document.getElementById('login-form');
const questionCounter = document.getElementById('question-counter');
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');

const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const submitBtn = document.getElementById('submit-btn');

function selectRandomQuestions() {
  for (let i = ALL_QUESTIONS.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [ALL_QUESTIONS[i], ALL_QUESTIONS[j]] = [ALL_QUESTIONS[j], ALL_QUESTIONS[i]];
  }
  selectedQuestions = ALL_QUESTIONS.slice(0, QUIZ_SIZE);
  studentAnswers = new Array(QUIZ_SIZE).fill(null);
}

function renderQuestion() {
  const question = selectedQuestions[currentQuestionIndex];
  questionCounter.innerHTML = `Question **${currentQuestionIndex + 1}** of **${QUIZ_SIZE}**`;
  questionText.textContent = `${currentQuestionIndex + 1}. ${question.q}`;
  optionsContainer.innerHTML = '';

  question.opts.forEach((option, index) => {
    const label = document.createElement('label');
    label.innerHTML = `
  <input type="radio" name="answer" value="${index}"
    ${studentAnswers[currentQuestionIndex] === index ? 'checked' : ''}>
  ${option.replace(/</g, "&lt;").replace(/>/g, "&gt;")}
`;

    optionsContainer.appendChild(label);
  });

  optionsContainer.querySelectorAll('input[type="radio"]').forEach(radio => {
    radio.addEventListener('change', (event) => {
      studentAnswers[currentQuestionIndex] = parseInt(event.target.value);
    });
  });

  updateNavigationButtons();
}

function updateNavigationButtons() {
  prevBtn.disabled = currentQuestionIndex === 0;
  nextBtn.classList.remove('hidden');
  submitBtn.classList.add('hidden');
  if (currentQuestionIndex === QUIZ_SIZE - 1) {
    nextBtn.classList.add('hidden');
    submitBtn.classList.remove('hidden');
  }
}

function showResults() {
  let correctCount = 0;
  let attemptedCount = 0;
  
  for (let i = 0; i < QUIZ_SIZE; i++) {
    const studentAnswerIndex = studentAnswers[i];
    const correctAnswerIndex = selectedQuestions[i].a;
    if (studentAnswerIndex !== null) {
      attemptedCount++;
      if (studentAnswerIndex === correctAnswerIndex) {
        correctCount++;
      }
    }
  }

  const incorrectCount = attemptedCount - correctCount;
  const skippedCount = QUIZ_SIZE - attemptedCount;

  document.getElementById('final-alert').textContent = `Congratulations, ${studentName}! You have successfully completed the quiz.`;
  document.getElementById('score-name').textContent = studentName;
  document.getElementById('score-class').textContent = studentClass;
  document.getElementById('stats-attempted').textContent = attemptedCount;
  document.getElementById('stats-skipped').textContent = skippedCount;
  document.getElementById('stats-correct').textContent = correctCount;
  document.getElementById('stats-incorrect').textContent = incorrectCount;
  document.getElementById('final-score').textContent = correctCount;

  quizContainer.classList.add('hidden');
  scoreContainer.classList.remove('hidden');
}

loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  studentName = document.getElementById('student-name').value;
  studentClass = document.getElementById('student-class').value;
  loginContainer.classList.add('hidden');
  quizContainer.classList.remove('hidden');
  document.getElementById('welcome-message').textContent = `Welcome, ${studentName} (${studentClass})`;
  selectRandomQuestions();
  currentQuestionIndex = 0;
  renderQuestion();
});

nextBtn.addEventListener('click', () => {
  if (currentQuestionIndex < QUIZ_SIZE - 1) {
    currentQuestionIndex++;
    renderQuestion();
  }
});

prevBtn.addEventListener('click', () => {
  if (currentQuestionIndex > 0) {
    currentQuestionIndex--;
    renderQuestion();
  }
});

submitBtn.addEventListener('click', () => {
  if (confirm("Are you sure you want to submit the quiz? You cannot change your answers after submission.")) {
    showResults();
  }
});
