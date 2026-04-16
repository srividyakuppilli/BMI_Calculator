function calculateBMI() {
  let name = document.getElementById("name").value;
  let gender = document.getElementById("gender").value;
  let height = document.getElementById("height").value / 100;
  let weight = document.getElementById("weight").value;

  if (!name || !gender || !height || !weight) {
    alert("Fill all fields");
    return;
  }

  let bmi = (weight / (height * height)).toFixed(1);

  let category = "";
  let tips = "";

  if (bmi < 18.5) {
    category = "Underweight";
    tips = "Eat more protein & calories 🍗";
  } else if (bmi < 24.9) {
    category = "Normal";
    tips = "Great! Maintain your lifestyle 💪";
  } else if (bmi < 29.9) {
    category = "Overweight";
    tips = "Start exercise + balanced diet 🏃";
  } else {
    category = "Obese";
    tips = "Focus on fat loss + cardio 🔥";
  }

  // Update result
  document.getElementById("result").innerHTML = `
    <h2>${name}</h2>
    <h3>BMI: ${bmi}</h3>
    <h3>${category}</h3>
    <p>${tips}</p>
  `;

  // Animate gauge
  let angle = (bmi / 40) * 180;
  document.getElementById("gaugeFill").style.transform = `rotate(${angle}deg)`;
  document.getElementById("bmiValue").innerText = bmi;

  saveHistory(name, bmi, category);
}

function clearData() {
  document.querySelectorAll("input").forEach((i) => (i.value = ""));
  document.getElementById("result").innerHTML = "";
}

/* Dark Mode */
function toggleTheme() {
  document.body.classList.toggle("dark");
}

/* History */
function saveHistory(name, bmi, category) {
  let history = JSON.parse(localStorage.getItem("bmiHistory")) || [];
  history.push({ name, bmi, category });

  localStorage.setItem("bmiHistory", JSON.stringify(history));
  displayHistory();
}

function displayHistory() {
  let history = JSON.parse(localStorage.getItem("bmiHistory")) || [];
  let list = document.getElementById("historyList");

  list.innerHTML = "";

  history
    .slice(-5)
    .reverse()
    .forEach((item) => {
      let li = document.createElement("li");
      li.innerText = `${item.name} - ${item.bmi} (${item.category})`;
      list.appendChild(li);
    });
}

displayHistory();
