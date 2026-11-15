# Animated Border OTP Login

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/animated-border-otp-login/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A responsive front-end recreation of the uploaded video, titled **Animated Border OTP Login**.

## Visible elements recreated
- Dark navy background and centered heading.
- Organic rounded animated border with a moving pink, purple and blue gradient.
- Dark OTP verification card.
- Six individual one-character inputs.
- Verify OTP button with blue-to-purple gradient.
- "Didn't receive code? Resend" link.

## Functional behaviour added
- Automatically moves focus to the next digit.
- Backspace and arrow-key navigation.
- Accepts a six-digit code pasted into any OTP field.
- Verify checks that all six fields contain a digit.
- Resend clears the fields and resets the demo form.

## Project files
- `index.html` — semantic form and layout.
- `style.css` — responsive styling, gradient border and keyframe animations.
- `script.js` — OTP input interactions.

## Run
Open `index.html` directly in a modern browser, or open the folder in VS Code and run it with Live Server. No dependencies or build step required.

## Important
This is a front-end demo. It does not send an SMS/email, generate a real OTP, or authenticate a user. Connect the form to a trusted backend OTP service before production use.

## Source fidelity
The video clearly shows the HTML structure and six `input maxlength="1"` elements, plus the visual design. The complete original CSS/JavaScript is not fully visible in the recording. The styling and interaction code in this project are a working recreation, not a byte-for-byte extraction of hidden source code.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
