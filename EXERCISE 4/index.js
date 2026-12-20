// SECRET CODE  ---------------------------------------------------------
const SECRET_CODE = 2359;

// DOMS ELEMENTS  ---------------------------------------------------------
const passwordView = document.getElementById("passwordView");
const lostView = document.getElementById("lostView");
const wonView = document.getElementById("wonView");

const checkButton = document.getElementById("checkButton");
checkButton.addEventListener("click", handleCheck);

const tryAgainButton = document.getElementById("tryAgainButton");
tryAgainButton.addEventListener("click", showGame);

const passwordInput = document.getElementById("passwordInput");
passwordInput.addEventListener("keypress", handleEnterPasserord);

const instructionLabel = document.getElementById("instructionLabel");
 
// Hide a given element
function hide(element) {
  element.style.display = "none";
}

// Show a given element
function show(element) {
  element.style.display = "block";
}

function showGame() {
  // You can use this function to dispaly the Game view
triesLeft = 3;
  passwordInput.value = "";
  instructionLabel.textContent = "Enter your code (You can try 3 times only !)";
  hide(lostView);
  hide(wonView);
  show(passwordView);
}

function showWin() {
  // You can use this function to dispaly the Win View
  hide(passwordView);
  show(wonView);
}
function showLost() {
    // You can use this function to dispaly the Lost View
    hide(passwordView);
  show(lostView);
 
}

 
function handleCheck() {
     // Manage your logic when the button is pressed
     if (passwordInput.value === String(SECRET_CODE)) {
    showWin();
  } else {
    triesLeft--;
    passwordInput.value = "";

    if (triesLeft === 0) {
      showLost();
    } else {
      instructionLabel.textContent = "Wrong code. Tries left: " + triesLeft;
    }
  }
}

// MAIN   ---------------------------------------------------------

 