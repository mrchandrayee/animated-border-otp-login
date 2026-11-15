const form = document.getElementById("otpForm");
const inputs = [...document.querySelectorAll(".otp input")];
const statusText = document.getElementById("status");
const resendBtn = document.getElementById("resendBtn");

function setStatus(message, type = "") {
  statusText.textContent = message;
  statusText.className = `status ${type}`.trim();
}

function updateInput(input) {
  input.classList.toggle("filled", input.value !== "");
}

inputs.forEach((input, index) => {
  input.addEventListener("input", () => {
    input.value = input.value.replace(/\D/g, "").slice(-1);
    updateInput(input);
    if (input.value && index < inputs.length - 1) inputs[index + 1].focus();
    setStatus("");
  });

  input.addEventListener("keydown", event => {
    if (event.key === "Backspace" && !input.value && index > 0) {
      inputs[index - 1].focus();
    } else if (event.key === "ArrowLeft" && index > 0) {
      inputs[index - 1].focus();
    } else if (event.key === "ArrowRight" && index < inputs.length - 1) {
      inputs[index + 1].focus();
    } else if (event.key === "Enter") {
      form.requestSubmit();
    }
  });

  input.addEventListener("paste", event => {
    event.preventDefault();
    const pasted = (event.clipboardData || window.clipboardData)
      .getData("text").replace(/\D/g, "").slice(0, inputs.length);
    pasted.split("").forEach((digit, i) => {
      inputs[i].value = digit;
      updateInput(inputs[i]);
    });
    const nextEmpty = inputs.find(input => !input.value);
    (nextEmpty || inputs[inputs.length - 1]).focus();
    setStatus("");
  });
});

form.addEventListener("submit", event => {
  event.preventDefault();
  const code = inputs.map(input => input.value).join("");
  if (code.length !== 6) {
    setStatus("Please enter all 6 digits.", "error");
    inputs.find(input => !input.value)?.focus();
    return;
  }
  // Front-end demo only: no real OTP is sent or authenticated.
  setStatus(`Demo: code ${code} entered successfully.`);
});

resendBtn.addEventListener("click", () => {
  inputs.forEach(input => {
    input.value = "";
    updateInput(input);
  });
  setStatus("Demo OTP reset. Enter a new six-digit code.");
  inputs[0].focus();
});
