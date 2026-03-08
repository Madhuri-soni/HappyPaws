// script.js
const yearEl = document.getElementById("year");
yearEl.textContent = new Date().getFullYear();

// Smooth scroll for in-page anchors
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    const target = document.querySelector(id);
    if (!target) return;

    e.preventDefault();
    target.scrollIntoView({ behavior: "smooth", block: "start" });

    // close mobile menu after clicking
    mobileNav.classList.remove("open");
    menuBtn.setAttribute("aria-expanded", "false");
  });
});

// Mobile menu toggle
const menuBtn = document.getElementById("menuBtn");
const mobileNav = document.getElementById("mobileNav");

menuBtn.addEventListener("click", () => {
  const isOpen = mobileNav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(isOpen));
});

// "Get Started" scroll
const getStartedBtn = document.getElementById("getStartedBtn");
getStartedBtn.addEventListener("click", () => {
  document.querySelector("#why")?.scrollIntoView({ behavior: "smooth" });
});

// Quick Start form message
const moodForm = document.getElementById("moodForm");
const moodResult = document.getElementById("moodResult");

const moodData = {
  "wagging-fast": {
    title: "Your dog is excited and happy! 🐶",
    meaning:
      "Fast tail wagging usually means your dog is excited, playful, or very happy to see you.",
    tip: "Greet calmly or enjoy a short play session.",
  },
  "wagging-slow": {
    title: "Your dog may be unsure or curious. 🐾",
    meaning:
      "Slow tail wagging can mean your dog is observing the situation and feeling cautious.",
    tip: "Approach gently and watch the rest of their body language.",
  },
  "rolling-back": {
    title: "Your dog feels safe and trusting. 💗",
    meaning:
      "Rolling on the back often means trust, relaxation, or a request for belly rubs.",
    tip: "If your dog looks relaxed, gentle affection is welcome.",
  },
  zoomies: {
    title: "Your dog has a burst of energy! ⚡",
    meaning:
      "Zoomies are normal and usually happen when dogs feel playful, excited, or need to release energy.",
    tip: "Let them move safely in an open space.",
  },
  "head-tilt": {
    title: "Your dog is curious and listening. 👂",
    meaning:
      "Head tilting often means your dog is trying to understand a sound, word, or tone.",
    tip: "This is a great time to talk gently or practice a command.",
  },
  staring: {
    title: "Your dog wants something. 👀",
    meaning:
      "Dogs often stare when they want food, play, attention, or are waiting for your response.",
    tip: "Check whether they need water, potty time, food, or affection.",
  },
  following: {
    title: "Your dog feels bonded with you. 🧡",
    meaning:
      "Following you around usually shows attachment, trust, and a desire to stay near you.",
    tip: "This is normal, but give them independent play time too.",
  },
  hiding: {
    title: "Your dog may be stressed or uncomfortable. 🌧️",
    meaning:
      "Hiding or avoiding interaction can mean fear, stress, tiredness, or sometimes illness.",
    tip: "Give them space and observe if this continues.",
  },
  barking: {
    title: "Your dog may be alert, bored, or anxious. 🔔",
    meaning:
      "Excessive barking can happen when dogs want attention, hear something unusual, or feel restless.",
    tip: "Try exercise, mental stimulation, and calm reassurance.",
  },
  chewing: {
    title: "Your dog is exploring or teething. 🦴",
    meaning:
      "Chewing is very common in puppies and can also happen when dogs are bored.",
    tip: "Offer chew toys and redirect away from furniture or shoes.",
  },
  licking: {
    title: "Your dog is showing affection or seeking comfort. 😊",
    meaning:
      "Licking can be a sign of love, attention-seeking, or self-soothing.",
    tip: "If it becomes excessive, observe for anxiety or skin issues.",
  },
  pacing: {
    title: "Your dog may be restless. 🚶",
    meaning:
      "Pacing can happen due to excitement, anxiety, discomfort, or needing a walk or potty break.",
    tip: "Check their routine and see if they need exercise or calm reassurance.",
  },
};

moodForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const dogName = document.getElementById("dogName").value.trim() || "Your dog";
  const selectedMood = document.getElementById("dogMood").value;
  const moodInfo = moodData[selectedMood];

  moodResult.classList.add("show");
  moodResult.innerHTML = `
    <h4>${dogName}: ${moodInfo.title}</h4>
    <p>${moodInfo.meaning}</p>
    <p class="mood-tip"><strong>Tip:</strong> ${moodInfo.tip}</p>
  `;
});
// Newsletter form
const newsletter = document.getElementById("newsletter");
const newsMsg = document.getElementById("newsMsg");

newsletter.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("email").value.trim();

  if (!email.includes("@")) {
    newsMsg.textContent = "Please enter a valid email.";
    return;
  }

  newsMsg.textContent = "Subscribed! You’ll get a tip next week 🐾";
  newsletter.reset();
});
/* ========================= */
/* Dynamic Explore Tips */
/* ========================= */

const tipsData = [
  {
    category: "nutrition",
    title: "Balanced Meals",
    description:
      "Feed your puppy at consistent times daily for better digestion.",
  },
  {
    category: "nutrition",
    title: "Safe Foods",
    description:
      "Avoid chocolate, grapes, and onions. Always research before sharing food.",
  },
  {
    category: "training",
    title: "Positive Reinforcement",
    description: "Reward good behavior immediately with treats or praise.",
  },
  {
    category: "training",
    title: "Short Sessions",
    description: "Keep training sessions under 10 minutes for better focus.",
  },
  {
    category: "growth",
    title: "Weekly Weigh-In",
    description: "Track your dog's weight weekly to monitor healthy growth.",
  },
  {
    category: "health",
    title: "Vaccination Schedule",
    description: "Stay consistent with vet visits and vaccination timelines.",
  },
];

const tipsGrid = document.getElementById("tipsGrid");
const filterButtons = document.querySelectorAll(".filter-btn");

function displayTips(category) {
  tipsGrid.innerHTML = "";

  const filtered =
    category === "all"
      ? tipsData
      : tipsData.filter((tip) => tip.category === category);

  filtered.forEach((tip) => {
    const card = document.createElement("div");
    card.classList.add("tip-card");

    card.innerHTML = `
      <h3>${tip.title}</h3>
      <p>${tip.description}</p>
    `;

    tipsGrid.appendChild(card);
  });
}

displayTips("all");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelector(".filter-btn.active").classList.remove("active");
    btn.classList.add("active");

    const category = btn.getAttribute("data-category");
    displayTips(category);
  });
});
