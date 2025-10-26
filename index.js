let tabs = document.getElementsByClassName("tab");
let previous = document.getElementById("prevBtn");
let next = document.getElementById("nextBtn");
let form = document.getElementById("regForm");
let steps = document.getElementsByClassName("step");
let checkBox = document.getElementById("checkbox");
let password = document.getElementById("password");

let currentTab = 0;

let showTab = (n) => {
  tabs[n].style.display = "block";
  if (n == 0) previous.style.display = "none";
  else previous.style.display = "inline";
  if (n == tabs.length - 1) next.innerHTML = "Submit";
  else next.innerHTML = "Next";

  fixStepIndicator(n);
};

function nextPrev(n) {
  var x = document.getElementsByClassName("tab");
  var steps = document.getElementsByClassName("step");

  if (n == 1 && !validateForm()) return false;

  if (n == -1) {
    let inputs = x[currentTab].getElementsByTagName("input");
    let empty = true;
    for (let i = 0; i < inputs.length; i++) {
      if (inputs[i].value.trim() !== "") {
        empty = false;
        break;
      }
    }
    if (empty) {
      steps[currentTab].classList.remove("finish");
    }
  }

  x[currentTab].style.display = "none";

  currentTab = currentTab + n;

  if (currentTab >= x.length) {
    document.getElementById("regForm").submit();
    return false;
  }

  showTab(currentTab);
}

let validateForm = () => {
  let inputs = tabs[currentTab].getElementsByTagName("input");
  let valid = true;

  for (let i = 0; i < inputs.length; i++) {
    if (inputs[i].value.trim() === "") {
      inputs[i].classList.add("invalid");
      valid = false;
    } else {
      inputs[i].classList.remove("invalid");
    }
  }

  if (!valid) {
    steps[currentTab].classList.remove("finish");
  } else {
    steps[currentTab].classList.add("finish");
  }

  return valid;
};

let fixStepIndicator = (n) => {
  for (let i = 0; i < steps.length; i++) {
    steps[i].className = steps[i].className.replace(" active", "");
  }
  steps[n].className += " active";
};

let showPassword = () => {
  if (password.type === "password") {
    password.type = "text";
  } else {
    password.type = "password";
  }
};

showTab(currentTab);
