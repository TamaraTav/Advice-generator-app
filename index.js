`use strict`;

const advice_text = document.querySelector(".advice");
const advice_generate_button = document.querySelector(".dice_container");
const advice_numeration = document.querySelector(".advice_numeration");

// remembering advice that was displayed before page refreshing and assigning in default text if no informaton in stored in "advice" on the computer yet
let advice = localStorage.getItem("advice");
advice_text.textContent =
  advice ||
  "“It is easy to sit up and take notice, what's difficult is getting up and taking action.”";

let advice_id = localStorage.getItem("advice_id");
advice_numeration.textContent = `ADVICE #${advice_id || 117}`;

function setLoadingState() {
  advice_generate_button.classList.add("loading");
  advice_text.classList.add("loading");
}

function removeLoadingState() {
  advice_generate_button.classList.remove("loading");
  advice_text.classList.remove("loading");
}

function updateAdviceWithAnimation(newAdvice, newId) {
  advice_text.classList.remove("fade-in", "loading");
  advice_text.classList.add("fade-out");
  advice_numeration.classList.remove("fade-in");
  advice_numeration.classList.add("fade-out");

  setTimeout(() => {
    advice_text.textContent = newAdvice;
    advice_numeration.textContent = `ADVICE #${newId}`;
    advice_text.classList.remove("fade-out");
    advice_text.classList.add("fade-in");
    advice_numeration.classList.remove("fade-out");
    advice_numeration.classList.add("fade-in");

    setTimeout(() => {
      advice_text.classList.remove("fade-in");
      advice_numeration.classList.remove("fade-in");
    }, 400);
  }, 300);
}

function getAdvice() {
  setLoadingState();

  fetch("https://api.adviceslip.com/advice")
    .then((response) => {
      if (response.ok) {
        console.log("SUCCESS"); // printing in console "SUCCESS" if everything went all right - 200 level status code
      } else {
        console.log("FAIL"); // printing in console "FAIL" if something didn't go well
      }
      return response.json();
    })
    .then((data) => {
      let advice = data.slip.advice;
      localStorage.setItem("advice", advice);
      localStorage.setItem("advice_id", data.slip.id);
      updateAdviceWithAnimation(advice, data.slip.id);
      console.log(data);
      removeLoadingState();
    })
    // using catch method for occasions of network error or browser having hard time connecting to the internet
    .catch((error) => {
      console.error(error);
      updateAdviceWithAnimation(
        "Sorry, there was an error. Please try again later.",
        advice_id || 0
      );
      removeLoadingState();
    });
}

advice_generate_button.addEventListener("click", getAdvice);

advice_generate_button.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    if (!advice_generate_button.classList.contains("loading")) {
      getAdvice();
    }
  }
});
