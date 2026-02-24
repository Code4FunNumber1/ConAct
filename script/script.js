// ─────────────────────────────────────────────
//  FEATURE 1: Grade Calculator
//  Skills: querySelector, addEventListener, .value, if/else chain
// ─────────────────────────────────────────────


let scoreInput = document.querySelector("#scoreInput");
let gradeBtn = document.querySelector("#gradeBtn");
let gradeOutput = document.querySelector("#gradeOutput");


gradeBtn.addEventListener("click", () => {
    const score = Number(scoreInput.value);
    if (score >= 90) {
        gradeOutput.textContent = `🅰️ A — Excellent!`
    } else if (score >= 80) {
        gradeOutput.textContent = `🅱️ B — Great job!`
    } else if (score >= 70) {
        gradeOutput.textContent = `©️ C — Not bad!`
    } else if (score >= 60) {
        gradeOutput.textContent = `📝 D — Needs improvement`
    } else {
        gradeOutput.textContent = `Let's study more`
    }
    gradeOutput.classList.add("active")
})


let ageInput = document.querySelector("#ageInput");
let weekendSelect  = document.querySelector("#weekendSelect");
let ticketBtn = document.querySelector("#ticketBtn");
let ticketOutput = document.querySelector("#ticketOutput");


ticketBtn.addEventListener("click", () => {
    let age = Number(ageInput.value);
    let weekend = weekendSelect.value;
    const isWeekend = weekend === "yes"

    if (age < 0 || age > 120){
        ticketOutput.textContent = `⚠️ Please enter a valid age`
    } else if (age <= 5){
        ticketOutput.textContent = `🎈 Free! Kids 5 and under are free`
    }else if(age <= 12){
        if(isWeekend){
            ticketOutput.textContent = `🎟️ Child Weekend: $8.00`
        }else {
            ticketOutput.textContent = `🎟️ Child Weekday: $5.00`
        }
    }else if(age >= 65){
        ticketOutput.textContent = `👴 Senior Discount: $6.00`
    }else {
        if(isWeekend){
            ticketOutput.textContent =`🎟️ Adult Weekend: $15.00`
        } else {
           ticketOutput.textContent = `🎟️ Adult Weekday: $10.00`
        }
    }
    ticketOutput.classList.add("active")
})


let daySelect = document.querySelector("#daySelect");
let dayBtn = document.querySelector("#dayBtn");
let dayOutput = document.querySelector("#dayOutput");

dayBtn.addEventListener("click", () => {
    const day = daySelect.value;

    switch (day){
        case "monday":
            dayOutput.textContent = `💪 Chest day — hit the gym!`
            break;
        case "tuesday":
            dayOutput.textContent = `📚 Study session — review your notes`
            break;
        case "wednesday":
            dayOutput.textContent = `🎮 Hump day — game night!`
            break;
        case "thursday":
            dayOutput.textContent = `💻 Code day — work on a project`
            break;
        case "friday":
            dayOutput.textContent = `🎉 TGIF — movie night!`
            break;
        case "saturday":
            dayOutput.textContent = `🏀 Weekend vibes — play some sports`
            break;
        case "sunday":
            dayOutput.textContent = `😴 Rest day — recharge for the week`
            break;
        default:
            dayOutput.textContent = `🤔 Pick a day first!`
    }
    dayOutput.classList.add("active")
})


let tempInput = document.querySelector("#tempInput");
let rainSelect = document.querySelector("#rainSelect");
let tempBtn = document.querySelector("#tempBtn");
let tempOutput = document.querySelector("#tempOutput");

tempBtn.addEventListener("click", () => {
    let temp = Number(tempInput.value);
    let rain = rainSelect.value;
    const isRaining = rain === "yes"

    if (temp >= 85 && isRaining) {
        ticketOutput.textContent = `🌧️ Hot & rainy — umbrella + light clothes`
    }
})
// TODO 10 (BONUS): Add a click event listener to tempBtn
//   Inside the listener:
//   - Get the temp from tempInput (convert to Number)
//   - Get the rain value from rainSelect
//   - Create a boolean: const isRaining = rain === "yes"
//   - Write an if/else chain:
//       If temp >= 85 AND isRaining → "🌧️ Hot & rainy — umbrella + light clothes"
//       Else if temp >= 85 → "☀️ It's hot — shorts, sunscreen, stay hydrated!"
//       Else if temp >= 60 AND isRaining → "🌂 Mild & rainy — bring a jacket and umbrella"
//       Else if temp >= 60 → "😎 Perfect weather — t-shirt and jeans!"
//       Else if temp >= 32 AND isRaining → "🥶 Cold & rainy — heavy coat and umbrella!"
//       Else if temp >= 32 → "🧥 It's chilly — wear a warm coat"
//       Else → "❄️ Freezing! Bundle up — hat, gloves, heavy coat"
//   Set tempOutput.textContent and add "active" class