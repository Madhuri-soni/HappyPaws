const buttons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".tip-card");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelector(".active").classList.remove("active");
    button.classList.add("active");

    const category = button.dataset.category;
    clearTool();

    // If button doesn't have a category (like tool button), stop here
    if (!category) return;

    cards.forEach((card) => {
      if (category === "all" || card.dataset.category === category) {
        card.style.display = "block";
      } else {
        card.style.display = "none";
      }
    });
  });
});
const toolContainer = document.getElementById("toolContainer");
const clearTool = () => {
  toolContainer.innerHTML = "";
};

const mealPlanBtn = document.getElementById("mealPlanBtn");
const safeTreatBtn = document.getElementById("safeTreatBtn");

/* ---------------- BALANCED MEALS BUTTON ---------------- */

mealPlanBtn.addEventListener("click", () => {
  toolContainer.innerHTML = `
    <div class="tool-card">
      <h2>Nutrition Calculator 🐾</h2>

      <form id="nutritionForm">
        <input type="text" id="breed" placeholder="Breed (e.g., Labrador)" required>

        <input type="number" id="age" placeholder="Age (months)" min="1" step="any" required>

        <input type="number" id="weight" placeholder="Weight (kg)" min="1" step="any" required>

        <select id="activity">
          <option value="1.2">Low Activity</option>
          <option value="1.5">Moderate Activity</option>
          <option value="2">High Activity</option>
        </select>

        <select id="diet">
          <option value="veg">Veg</option>
          <option value="nonveg">Non-Veg</option>
        </select>

        <button type="submit">Calculate</button>
      </form>

      <div id="result"></div>
    </div>
  `;

  const form = document.getElementById("nutritionForm");
  const result = document.getElementById("result");

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const breed = document.getElementById("breed").value;
    const weight = parseFloat(document.getElementById("weight").value);
    const activity = parseFloat(document.getElementById("activity").value);
    const diet = document.getElementById("diet").value;

    const RER = 70 * Math.pow(weight, 0.75);
    const calories = Math.round(RER * activity);
    const grams = Math.round(calories / 4);

    let foodList =
      diet === "veg"
        ? `
        <ul>
          <li>Rice</li>
          <li>Sweet Potato</li>
          <li>Carrot</li>
          <li>Pumpkin</li>
          <li>Paneer (small amount)</li>
        </ul>`
        : `
        <ul>
          <li>Boiled Chicken</li>
          <li>Eggs</li>
          <li>Fish</li>
          <li>Lamb (occasionally)</li>
          <li>Chicken Liver</li>
        </ul>`;

    result.innerHTML = `
      <div class="result-card">
        <h3>Results for ${breed}</h3>
        <p><strong>Daily Calories:</strong> ${calories} kcal</p>
        <p><strong>Recommended Food Amount:</strong> approx ${grams} grams/day</p>
        <p><strong>Suggested Foods:</strong></p>
        ${foodList}
      </div>
    `;
  });
});

/* ---------------- SAFE TREAT BUTTON ---------------- */

safeTreatBtn.addEventListener("click", () => {
  toolContainer.innerHTML = `
    <div class="tool-card">
      <h2>Safe Treat Guide 🐾</h2>

      <div class="result-card">
        <h3>Safe Treats</h3>
        <ul>
          <li>Carrots</li>
          <li>Apples</li>
          <li>Bananas</li>
          <li>Pumpkin</li>
          <li>Plain Yogurt</li>
        </ul>

        <h3 style="margin-top:15px;">Avoid These</h3>
        <ul>
          <li>Chocolate</li>
          <li>Grapes</li>
          <li>Onions</li>
          <li>Garlic</li>
          <li>Xylitol</li>
        </ul>

        <div class="treat-search">
          <input type="text" id="treatInput" placeholder="Type a treat name..." />
          <button id="checkTreatBtn">Check</button>
        </div>

        <div id="treatResult"></div>
      </div>
    </div>
  `;

  const safeFoods = ["carrot", "apple", "banana", "pumpkin", "yogurt"];
  const badFoods = ["chocolate", "grapes", "onion", "garlic", "xylitol"];

  const checkBtn = document.getElementById("checkTreatBtn");
  const input = document.getElementById("treatInput");
  const treatResult = document.getElementById("treatResult");

  checkBtn.addEventListener("click", () => {
    const value = input.value.toLowerCase().trim();

    if (!value) {
      treatResult.innerHTML = `<p style="color:red;">Please enter a treat name.</p>`;
      return;
    }

    if (safeFoods.includes(value)) {
      treatResult.innerHTML = `<p style="color:green;">✅ ${value} is SAFE in moderation.</p>`;
    } else if (badFoods.includes(value)) {
      treatResult.innerHTML = `<p style="color:red;">❌ ${value} should be AVOIDED.</p>`;
    } else {
      treatResult.innerHTML = `<p style="color:#ff7a00;">⚠ ${value} not in database. Please consult a vet.</p>`;
    }
  });
});
// ---------------- TRAINING TOOLS ----------------
const pottyGuideBtn = document.getElementById("pottyGuideBtn");
const basicCommandsBtn = document.getElementById("basicCommandsBtn");
const behaviourFixBtn = document.getElementById("behaviourFixBtn");

// Helper: show tool card
function showTool(html) {
  toolContainer.innerHTML = html;
}

// 1) Potty Training Guide
pottyGuideBtn.addEventListener("click", () => {
  showTool(`
    <div class="tool-card">
      <h2>Potty Training Guide 🐾</h2>

      <div class="result-card">
        <h3>Simple Routine</h3>
        <ul>
          <li>Take your pup out <b>after waking up</b></li>
          <li>Take out <b>after meals</b></li>
          <li>Take out <b>after play</b></li>
          <li>Take out every <b>2–3 hours</b> (puppies)</li>
        </ul>

        <h3 style="margin-top:12px;">Golden Rule</h3>
        <p>Reward immediately when they potty in the right place.</p>

        <h3 style="margin-top:12px;">If Accident Happens</h3>
        <ul>
          <li>Don’t punish</li>
          <li>Clean the spot properly</li>
          <li>Stick to the schedule</li>
        </ul>
      </div>
    </div>
  `);
});

// 2) Basic Commands
basicCommandsBtn.addEventListener("click", () => {
  showTool(`
    <div class="tool-card">
      <h2>Basic Commands 🐾</h2>

      <div class="result-card">
        <h3>Start with these</h3>
        <ul>
          <li><b>Sit</b> — treat above nose, move back, reward when sitting</li>
          <li><b>Stay</b> — ask sit, take 1 step back, reward calm</li>
          <li><b>Come</b> — call name + “come”, reward instantly</li>
          <li><b>Down</b> — lure treat to floor, reward when down</li>
          <li><b>Leave it</b> — show treat, say leave it, reward when they ignore</li>
        </ul>

        <p style="margin-top:12px;"><b>Tip:</b> Keep sessions short (5–10 mins) and fun.</p>
      </div>
    </div>
  `);
});

// 3) Fix Behaviour Problems
behaviourFixBtn.addEventListener("click", () => {
  showTool(`
    <div class="tool-card">
      <h2>Fix Behaviour Problems 🐾</h2>

      <div class="result-card">
        <h3>Common Issues + Quick Fix</h3>
        <ul>
          <li><b>Jumping:</b> Ignore jumping, reward calm/sit</li>
          <li><b>Biting:</b> Stop play immediately, give chew toy</li>
          <li><b>Barking:</b> Reward quiet moments, avoid yelling</li>
          <li><b>Leash Pulling:</b> Stop walking when pulling, move when leash is loose</li>
        </ul>

        <p style="margin-top:12px;"><b>Rule:</b> Reward the behaviour you want to see again.</p>
      </div>
    </div>
  `);
});
// ✅ tips.js (ADD this at the BOTTOM of your file)

// IMPORTANT: This assumes you already have:
// const toolContainer = document.getElementById("toolContainer");

// ---------------- HEALTH TOOLS ----------------
const idealWeightBtn = document.getElementById("idealWeightBtn");
const vaccineScheduleBtn = document.getElementById("vaccineScheduleBtn");
const warningSignsBtn = document.getElementById("warningSignsBtn");

// helper (safe to add even if you already have a helper)
function showTool(html) {
  toolContainer.innerHTML = html;
}

// 1) Ideal Weight
idealWeightBtn.addEventListener("click", () => {
  showTool(`
    <div class="tool-card">
      <h2>Check Ideal Weight 🐾</h2>

      <div class="result-card">
        <h3>Quick Body Check</h3>
        <ul>
          <li><b>Ideal:</b> Ribs can be felt but not seen, waist visible from above.</li>
          <li><b>Overweight:</b> No waist shape, ribs hard to feel.</li>
          <li><b>Underweight:</b> Ribs/spine clearly visible, low energy.</li>
        </ul>

        <h3 style="margin-top:12px;">Healthy Habits</h3>
        <ul>
          <li>Weigh weekly at the same time</li>
          <li>Measure food portions</li>
          <li>Daily walk + play</li>
        </ul>

        <p style="margin-top:10px;color:#555;">
          ⚠ If weight changes suddenly or your dog seems unwell, consult a vet.
        </p>
      </div>
    </div>
  `);
});

// 2) Vaccination Schedule
vaccineScheduleBtn.addEventListener("click", () => {
  showTool(`
    <div class="tool-card">
      <h2>Vaccination Schedule 🩺</h2>

      <div class="result-card">
        <h3>Puppy Vaccines</h3>
        <ul>
          <li>6–8 weeks → DHPP</li>
          <li>10–12 weeks → Booster</li>
          <li>14–16 weeks → Rabies</li>
        </ul>

        <h3 style="margin-top:15px;">Add Vaccination Reminder</h3>

        <div class="vaccination-form">
          <input type="text" id="vaccineName" placeholder="Vaccine name (Rabies, DHPP)" />
          <input type="date" id="vaccineDate" />
          <button id="saveVaccine">Save Reminder</button>
        </div>

        <div id="vaccineList"></div>

      </div>
    </div>
  `);

  loadVaccines();

  const saveBtn = document.getElementById("saveVaccine");

  saveBtn.addEventListener("click", () => {
    const name = document.getElementById("vaccineName").value;
    const date = document.getElementById("vaccineDate").value;

    if (!name || !date) {
      alert("Please enter vaccine name and date");
      return;
    }

    const vaccines = JSON.parse(localStorage.getItem("vaccines")) || [];

    vaccines.push({
      name: name,
      date: date,
    });

    localStorage.setItem("vaccines", JSON.stringify(vaccines));

    loadVaccines();

    document.getElementById("vaccineName").value = "";
    document.getElementById("vaccineDate").value = "";
  });
});
// 3) Warning Signs
warningSignsBtn.addEventListener("click", () => {
  showTool(`
    <div class="tool-card">
      <h2>Health Warning Signs 🚨</h2>

      <div class="result-card">
        <h3>Contact a Vet If You Notice</h3>
        <ul>
          <li>Not eating for 24 hours (or more)</li>
          <li>Repeated vomiting/diarrhea</li>
          <li>Extreme tiredness or weakness</li>
          <li>Limping or sudden pain</li>
          <li>Difficulty breathing</li>
          <li>Excessive scratching, rashes, hair loss</li>
        </ul>

        <h3 style="margin-top:12px;">Quick Home Checks</h3>
        <ul>
          <li>Fresh water available</li>
          <li>Normal pee/poop</li>
          <li>Normal energy level</li>
        </ul>

        <p style="margin-top:10px;color:#555;">
          ⚠ If symptoms are severe or sudden, don’t wait—contact a vet immediately.
        </p>
      </div>
    </div>
  `);
});
function loadVaccines() {
  const vaccineList = document.getElementById("vaccineList");
  const vaccines = JSON.parse(localStorage.getItem("vaccines")) || [];

  if (vaccines.length === 0) {
    vaccineList.innerHTML = "<p>No vaccination reminders added yet.</p>";
    return;
  }

  let html = "<h3 style='margin-top:15px;'>Upcoming Vaccinations</h3><ul>";

  const today = new Date();
  today.setHours(0, 0, 0, 0); // normalize to midnight

  const plural = (n) => (Math.abs(n) === 1 ? "day" : "days");

  vaccines.forEach((v) => {
    const vaccineDate = new Date(v.date);
    vaccineDate.setHours(0, 0, 0, 0); // normalize to midnight

    // future positive, past negative
    const diffDays = Math.round((vaccineDate - today) / (1000 * 60 * 60 * 24));

    let statusText = "";
    let statusColor = "#555";

    if (diffDays > 0) {
      statusText = `${v.name} is in ${diffDays} ${plural(diffDays)}.`;
      statusColor = diffDays <= 3 ? "#ff7a00" : "#2b2b2b";
    } else if (diffDays === 0) {
      statusText = `${v.name} is today.`;
      statusColor = "#ff7a00";
    } else {
      statusText = `You are late by ${Math.abs(diffDays)} ${plural(diffDays)} for ${v.name}.`;
      statusColor = "#d64545";
    }

    html += `
      <li style="margin-bottom:12px;">
        <b>${v.name}</b> – ${v.date}
        <br/>
        <span style="color:${statusColor}; font-size:0.95rem;">${statusText}</span>
      </li>
    `;
  });

  html += "</ul>";
  vaccineList.innerHTML = html;
}
