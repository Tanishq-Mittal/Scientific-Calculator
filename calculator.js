function appendValue(value, autoClose = false) {
  const display = document.getElementById("display") || document.getElementById("sciDisplay");
  if (display) {
    if (autoClose) {
      display.value += value + ")";
    } else {
      display.value += value;
    }
  }
}

function clearDisplay() {
  const display = document.getElementById("display") || document.getElementById("sciDisplay");
  if (display) {
    display.value = "";
  }
}

function calculate() {
  const display = document.getElementById("display") || document.getElementById("sciDisplay");
  if (display) {
    try {
      display.value = eval(display.value);
    } catch {
      alert("Invalid Expression");
    }
  }
}