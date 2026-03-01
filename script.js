// Dark/Light Mode Toggle
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
}

// Simple Login Validation
function validateLogin() {
  const hardcodedUsername = "admin";
  const hardcodedPassword = "12345";

  const enteredUsername = document.getElementById("username").value;
  const enteredPassword = document.getElementById("password").value;

  const resultDiv = document.getElementById("loginResult");

  if (
    enteredUsername === hardcodedUsername &&
    enteredPassword === hardcodedPassword
  ) {
    resultDiv.innerHTML = '<span class="login-success">Login Successful</span>';
  } else {
    resultDiv.innerHTML = '<span class="login-fail">Invalid Credentials</span>';
  }
  resultDiv.classList.add("show");
}

function resetLogin() {
  document.getElementById("username").value = "";
  document.getElementById("password").value = "";
  const resultDiv = document.getElementById("loginResult");
  resultDiv.classList.remove("show");
  resultDiv.innerHTML = "";
}

// Student Grade Calculator
function calculateGrade() {
  const name = document.getElementById("studentName").value;
  const marks = [
    Number(document.getElementById("sub1").value),
    Number(document.getElementById("sub2").value),
    Number(document.getElementById("sub3").value),
    Number(document.getElementById("sub4").value),
    Number(document.getElementById("sub5").value),
  ];

  if (name === "") {
    alert("Please enter student name.");
    return;
  }

  let total = 0;
  for (let i = 0; i < marks.length; i++) {
    total = total + marks[i];
  }

  const average = total / 5;
  let grade = "";
  let badgeClass = "";

  if (average >= 90) {
    grade = "A+";
    badgeClass = "badge-aplus";
  } else if (average >= 75) {
    grade = "A";
    badgeClass = "badge-a";
  } else if (average >= 60) {
    grade = "B";
    badgeClass = "badge-b";
  } else if (average >= 50) {
    grade = "C";
    badgeClass = "badge-c";
  } else {
    grade = "Fail";
    badgeClass = "badge-fail";
  }

  const resultDiv = document.getElementById("gradeResult");
  resultDiv.innerHTML =
    "<strong>Name:</strong> " +
    name +
    "<br>" +
    "<strong>Total:</strong> " +
    total +
    " / 500<br>" +
    "<strong>Average:</strong> " +
    average.toFixed(2) +
    "<br>" +
    '<strong>Grade:</strong> <span class="badge ' +
    badgeClass +
    '">' +
    grade +
    "</span>";
  resultDiv.classList.add("show");
}

function resetGrade() {
  document.getElementById("studentName").value = "";
  document.getElementById("sub1").value = "";
  document.getElementById("sub2").value = "";
  document.getElementById("sub3").value = "";
  document.getElementById("sub4").value = "";
  document.getElementById("sub5").value = "";
  const resultDiv = document.getElementById("gradeResult");
  resultDiv.classList.remove("show");
  resultDiv.innerHTML = "";
}

// Palindrome Checker
function updateCharCount() {
  const word = document.getElementById("palindromeInput").value;
  document.getElementById("charCounter").textContent =
    "Character count: " + word.length;
}

function checkPalindrome() {
  const word = document.getElementById("palindromeInput").value.toLowerCase();

  if (word === "") {
    alert("Please enter a word.");
    return;
  }

  let reversed = "";
  for (let i = word.length - 1; i >= 0; i--) {
    reversed = reversed + word[i];
  }

  const resultDiv = document.getElementById("palindromeResult");

  if (word === reversed) {
    resultDiv.innerHTML =
      '<strong>"' +
      word +
      '"</strong> → <span style="color: #27ae60; font-weight: 600;">Palindrome</span>';
  } else {
    resultDiv.innerHTML =
      '<strong>"' +
      word +
      '"</strong> → <span style="color: #e74c3c; font-weight: 600;">Not Palindrome</span>';
  }
  resultDiv.classList.add("show");
}

function resetPalindrome() {
  document.getElementById("palindromeInput").value = "";
  document.getElementById("charCounter").textContent = "Character count: 0";
  const resultDiv = document.getElementById("palindromeResult");
  resultDiv.classList.remove("show");
  resultDiv.innerHTML = "";
}

// Number Analyzer
function analyzeNumber() {
  const input = document.getElementById("numberInput").value;

  if (input === "") {
    alert("Please enter a number.");
    return;
  }

  const num = Number(input);
  let evenOdd = "";
  let sign = "";

  if (num % 2 === 0) {
    evenOdd = "Even";
  } else {
    evenOdd = "Odd";
  }

  if (num > 0) {
    sign = "Positive";
  } else if (num < 0) {
    sign = "Negative";
  } else {
    sign = "Zero";
  }

  let output =
    "<strong>Number:</strong> " +
    num +
    "<br>" +
    "<strong>Even/Odd:</strong> " +
    evenOdd +
    "<br>" +
    "<strong>Sign:</strong> " +
    sign;

  if (num > 0) {
    let numbersList = "";
    for (let i = 1; i <= num; i++) {
      numbersList = numbersList + i;
      if (i < num) {
        numbersList = numbersList + ", ";
      }
    }
    output =
      output +
      "<br><strong>Numbers from 1 to " +
      num +
      ':</strong><div class="numbers-list">' +
      numbersList +
      "</div>";
  }

  const resultDiv = document.getElementById("numberResult");
  resultDiv.innerHTML = output;
  resultDiv.classList.add("show");
}

function resetNumber() {
  document.getElementById("numberInput").value = "";
  const resultDiv = document.getElementById("numberResult");
  resultDiv.classList.remove("show");
  resultDiv.innerHTML = "";
}
