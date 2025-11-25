`use strict`;

const advice_text = document.querySelector(".advice");
const advice_generate_button = document.querySelector(".dice_container");
const advice_numeration = document.querySelector(".advice_numeration");
const retry_container = document.querySelector(".retry_container");
const retry_button = document.querySelector(".retry_button");

// remembering advice that was displayed before page refreshing and assigning in default text if no informaton in stored in "advice" on the computer yet
let advice = localStorage.getItem("advice");
advice_text.textContent =
  advice ||
  "“It is easy to sit up and take notice, what's difficult is getting up and taking action.”";

let advice_id = localStorage.getItem("advice_id");
advice_numeration.textContent = `ADVICE #${advice_id || 117}`;

// Cache for recently fetched advice IDs to avoid duplicates
const CACHE_KEY = "advice_cache";
const CACHE_SIZE = 10; // Keep last 10 advice IDs
let adviceCache = JSON.parse(localStorage.getItem(CACHE_KEY) || "[]");

// Throttle function to prevent multiple API calls
let lastCallTime = 0;
const THROTTLE_DELAY = 2000; // 2 seconds minimum between calls

function throttle(func, delay) {
  return function (...args) {
    const now = Date.now();
    if (now - lastCallTime >= delay) {
      lastCallTime = now;
      return func.apply(this, args);
    }
  };
}

function setLoadingState() {
  advice_generate_button.classList.add("loading");
  advice_text.classList.add("loading");
}

function removeLoadingState() {
  advice_generate_button.classList.remove("loading");
  advice_text.classList.remove("loading");
}

function showError(message) {
  advice_text.classList.add("error");
  advice_text.textContent = message;
  retry_container.classList.add("show");
}

function hideError() {
  advice_text.classList.remove("error");
  retry_container.classList.remove("show");
}

function updateAdviceCache(adviceId) {
  // Remove if already exists
  adviceCache = adviceCache.filter((id) => id !== adviceId);
  // Add to beginning
  adviceCache.unshift(adviceId);
  // Keep only last CACHE_SIZE items
  if (adviceCache.length > CACHE_SIZE) {
    adviceCache = adviceCache.slice(0, CACHE_SIZE);
  }
  // Save to localStorage
  localStorage.setItem(CACHE_KEY, JSON.stringify(adviceCache));
}

function isAdviceCached(adviceId) {
  return adviceCache.includes(adviceId);
}

function updateAdviceWithAnimation(newAdvice, newId, skipAnimation = false) {
  hideError();

  if (skipAnimation) {
    advice_text.textContent = newAdvice;
    advice_numeration.textContent = `ADVICE #${newId}`;
    return;
  }

  advice_text.classList.remove("fade-in", "loading", "error");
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
  if (advice_generate_button.classList.contains("loading")) {
    return;
  }

  setLoadingState();

  fetch("https://api.adviceslip.com/advice")
    .then((response) => {
      if (response.status === 429) {
        throw new Error("RATE_LIMIT");
      }
      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      let advice = data.slip.advice;
      let adviceId = data.slip.id;

      // Check if this advice was already shown recently
      const isDuplicate = isAdviceCached(adviceId);

      // Update cache
      updateAdviceCache(adviceId);

      // Save to localStorage
      localStorage.setItem("advice", advice);
      localStorage.setItem("advice_id", adviceId);

      // Update UI (skip animation if duplicate)
      updateAdviceWithAnimation(advice, adviceId, isDuplicate);
      removeLoadingState();
    })
    // using catch method for occasions of network error or browser having hard time connecting to the internet
    .catch((error) => {
      removeLoadingState();
      if (error.message === "RATE_LIMIT") {
        showError("Too many requests. Please wait a moment and try again.");
      } else {
        console.error("Error fetching advice:", error);
        showError("Sorry, there was an error. Please try again later.");
      }
    });
}

const throttledGetAdvice = throttle(getAdvice, THROTTLE_DELAY);

advice_generate_button.addEventListener("click", throttledGetAdvice);

advice_generate_button.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    throttledGetAdvice();
  }
});

retry_button.addEventListener("click", () => {
  throttledGetAdvice();
});

retry_button.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    throttledGetAdvice();
  }
});
