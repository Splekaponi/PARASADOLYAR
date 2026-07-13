const priceRanges = [
    { min: 100, max: 149, fee: 27 }, { min: 150, max: 199, fee: 36 },
    { min: 200, max: 249, fee: 45 }, { min: 250, max: 299, fee: 54 },
    { min: 300, max: 349, fee: 63 }, { min: 350, max: 399, fee: 72 },
    { min: 400, max: 449, fee: 81 }, { min: 450, max: 499, fee: 90 },
    { min: 500, max: 549, fee: 99 }, { min: 550, max: 599, fee: 108 },
    { min: 600, max: 649, fee: 117 }, { min: 650, max: 699, fee: 126 },
    { min: 700, max: 749, fee: 135 }, { min: 750, max: 799, fee: 144 },
    { min: 800, max: 849, fee: 153 }, { min: 850, max: 899, fee: 162 },
    { min: 900, max: 949, fee: 171 }, { min: 950, max: 999, fee: 180 },
    { min: 1000, max: 1049, fee: 189 }, { min: 1050, max: 1099, fee: 198 },
    { min: 1100, max: 1149, fee: 207 }, { min: 1150, max: 1199, fee: 216 },
    { min: 1200, max: 1249, fee: 225 }, { min: 1250, max: 1299, fee: 234 },
    { min: 1300, max: 1349, fee: 243 }, { min: 1350, max: 1399, fee: 252 },
    { min: 1400, max: 1449, fee: 261 }, { min: 1450, max: 1499, fee: 270 },
    { min: 1500, max: 1549, fee: 279 }, { min: 1550, max: 1599, fee: 288 },
    { min: 1600, max: 1649, fee: 297 }, { min: 1650, max: 1699, fee: 306 },
    { min: 1700, max: 1749, fee: 315 }, { min: 1750, max: 1799, fee: 324 },
    { min: 1800, max: 1849, fee: 333 }, { min: 1850, max: 1899, fee: 342 },
    { min: 1900, max: 1949, fee: 351 }, { min: 1950, max: 1999, fee: 360 },
    { min: 2000, max: 2049, fee: 369 }, { min: 2050, max: 2099, fee: 378 },
    { min: 2100, max: 2149, fee: 387 }, { min: 2150, max: 2199, fee: 396 },
    { min: 2200, max: 2249, fee: 405 }, { min: 2250, max: 2299, fee: 414 },
    { min: 2300, max: 2349, fee: 423 }, { min: 2350, max: 2399, fee: 432 },
    { min: 2400, max: 2449, fee: 441 }, { min: 2450, max: 2499, fee: 450 },
    { min: 2500, max: 2549, fee: 459 }, { min: 2550, max: 2599, fee: 468 },
    { min: 2600, max: 2649, fee: 477 }, { min: 2650, max: 2699, fee: 486 },
    { min: 2700, max: 2749, fee: 495 }, { min: 2750, max: 2799, fee: 504 },
    { min: 2800, max: 2849, fee: 513 }, { min: 2850, max: 2899, fee: 522 },
    { min: 2900, max: 2949, fee: 531 }, { min: 2950, max: 2999, fee: 540 }
];

let activeField = 'price';
let priceInputStr = "";
let shippingInputStr = "";

// True after a calculation is completed
let calculationFinished = false;

let history = [];
let historyVisible = true;

/* ===========================
   THEME SYSTEM
=========================== */

const themes = [
    "",
    "light",
    "pink",
    "mint",
    "lavender",
    "peach"
];

// Button shows the NEXT theme
const themeIcons = [
    "🌙",
    "☀️",
    "🌸",
    "🌿",
    "💜",
    "🍑"
];

let currentTheme = 0;

function updateThemeButton(){

    document.getElementById("theme-toggle-btn").innerText =
        themeIcons[currentTheme];

}

function applyTheme(){

    document.body.className = themes[currentTheme];

    updateThemeButton();

    localStorage.setItem("calculatorTheme", currentTheme);

}

function toggleTheme(){

    currentTheme++;

    if(currentTheme >= themes.length){

        currentTheme = 0;

    }

    applyTheme();

}

document.addEventListener("DOMContentLoaded",()=>{

    const savedTheme =
        localStorage.getItem("calculatorTheme");

    if(savedTheme !== null){

        currentTheme = parseInt(savedTheme);

    }

    applyTheme();

});

function focusField(field){

    activeField = field;

    document.getElementById("final-price-display").classList.remove("active-input");
    document.getElementById("shipping-input").classList.remove("active-input");

    if(field==="price"){
        document.getElementById("final-price-display").classList.add("active-input");
    }else{
        document.getElementById("shipping-input").classList.add("active-input");
    }

}

function appendValue(val){

    if(activeField==="price"){

        if(val==="." && priceInputStr.includes(".")) return;

        priceInputStr+=val;

        document.getElementById("final-price-display").value=priceInputStr;

    }else{

        if(val==="." && shippingInputStr.includes(".")) return;

        shippingInputStr+=val;

        document.getElementById("shipping-input").value=shippingInputStr;

    }

}

function handleBackspace(){

    if(activeField==="price"){

        priceInputStr=priceInputStr.slice(0,-1);

        document.getElementById("final-price-display").value=priceInputStr||"0";

    }else{

        shippingInputStr=shippingInputStr.slice(0,-1);

        document.getElementById("shipping-input").value=shippingInputStr||"0";

    }

}

window.addEventListener("keydown", function (e) {

    if (e.key === " ") {
        e.preventDefault();
        return;
    }

    if ((e.key >= "0" && e.key <= "9") || e.key === ".") {

        appendValue(e.key);

    }

    else if (e.key === "Backspace") {

        handleBackspace();

    }

    else if (e.key === "Enter") {

        e.preventDefault();

        // If a calculation is already shown,
        // Enter starts a new one.
        if (calculationFinished) {

            resetCalculator();
            return;

        }

        if (activeField === "price") {

            focusField("shipping");

        }

        else {

            calculateFinalPrice();

        }

    }

    else if (e.key === "Escape") {

        resetCalculator();

    }

});

// Allow Ctrl+V / Paste from anywhere
window.addEventListener("paste", function (e) {

    e.preventDefault();

    let pasted = (e.clipboardData || window.clipboardData).getData("text");

    // Keep only numbers and decimal point
    pasted = pasted.replace(/[^0-9.]/g, "");

    if (!pasted) return;

    // Prevent multiple decimal points
    const parts = pasted.split(".");
    if (parts.length > 2) {
        pasted = parts[0] + "." + parts.slice(1).join("");
    }

    if (activeField === "price") {

        priceInputStr = pasted;
        document.getElementById("final-price-display").value = pasted;

    } else {

        shippingInputStr = pasted;
        document.getElementById("shipping-input").value = pasted;

    }

});

function calculateFinalPrice(){

    const parsedPrice=parseFloat(priceInputStr)||0;

    const enteredShipping=parseFloat(shippingInputStr)||0;

    const combinedTotal=parsedPrice+enteredShipping;

    const matchedRange=priceRanges.find(item=>
        combinedTotal>=item.min &&
        combinedTotal<=item.max
    );

    if(!matchedRange){

        updateUI(
            combinedTotal,
            parsedPrice,
            enteredShipping,
            "No rules matched range",
            `Final = ${combinedTotal}`
        );

        return;

    }

    const standardFee=matchedRange.fee;

    // Rounded to whole number
    const finalResult = Math.round(combinedTotal - standardFee - 1);

    const conditionStr=`Shipping Fee Table Deducted (${standardFee})`;

    const mathTraceStr=
        `Final = (${parsedPrice.toFixed(2)} + ${enteredShipping.toFixed(2)}) - ${standardFee}`;

    updateUI(
        finalResult,
        parsedPrice,
        enteredShipping,
        conditionStr,
        mathTraceStr
    );
calculationFinished = true;
}
function updateUI(displayVal, p, s, condition, trace) {

    document.getElementById("log-price").innerText = p.toFixed(2);
    document.getElementById("log-shipping").innerText = s.toFixed(2);
    document.getElementById("log-condition").innerText = condition;
    document.getElementById("log-trace").innerText = trace;

    let finalDisplayText;
    let valueToCopy;

    // If the computed result is greater than or equal to the original price,
    // show both values and force the second one to be lower.
    if (displayVal >= p && p > 0) {

        const loweredPrice = Math.round(p - 2);

        finalDisplayText = `${Math.round(displayVal)} ➜ ${loweredPrice}`;

        valueToCopy = loweredPrice;

        document.getElementById("log-final-label").innerText =
    "Adjusted Price:";

    } else {

        const roundedResult = Math.round(displayVal);

        finalDisplayText = roundedResult.toString();

        valueToCopy = roundedResult;

        document.getElementById("log-final-label").innerText =
    "Adjusted Price:";

    }

    document.getElementById("log-final").innerText = finalDisplayText;
    document.getElementById("final-price-display").value = finalDisplayText;

    // Copy button always copies ONLY the final lower value
    const copyBtn = document.getElementById("copy-btn");

    if (copyBtn) {

        copyBtn.onclick = function () {

            navigator.clipboard.writeText(valueToCopy.toString());

            copyBtn.innerText = "Copied!";

            setTimeout(() => {

                copyBtn.innerText = "Copy";

            }, 1200);

        };

    }

}

function copyFinalResult() {

    let value = document.getElementById("log-final").innerText.trim();

    // If there's a "/" (e.g. "165 / 163"), copy only the lower number
    if (value.includes("/")) {
        value = value.split("/")[1].trim();
    }

    navigator.clipboard.writeText(value);

    const btn = document.getElementById("copy-btn");

    btn.innerText = "Copied!";

    setTimeout(() => {
        btn.innerText = "Copy";
    }, 1500);

}

function addHistory(price, shipping, finalValue) {

    history.unshift({

        price: price,
        shipping: shipping,
        final: finalValue

    });

    if (history.length > 5) {

        history.pop();

    }

    const tbody =
        document.querySelector("#history-table tbody");

    tbody.innerHTML = "";

    history.forEach(item => {

        const row = document.createElement("tr");

        row.innerHTML = `

            <td>${item.price}</td>

            <td>${item.shipping}</td>

            <td>${item.final}</td>

        `;

        tbody.appendChild(row);

    });

}

function toggleHistory() {

    const table =
        document.getElementById("history-table");

    const btn =
        document.querySelector(".history-toggle");

    historyVisible = !historyVisible;

    if (historyVisible) {

        table.classList.remove("hidden-history");

        btn.innerText = "Hide";

    } else {

        table.classList.add("hidden-history");

        btn.innerText = "Show";

    }

}

function resetCalculator() {

    calculationFinished = false;

    priceInputStr = "";
    shippingInputStr = "";

    document.getElementById("final-price-display").value = "0";
    document.getElementById("shipping-input").value = "0";

    document.getElementById("log-final-label").innerText =
        "Final Result:";

    updateUI(
        0,
        0,
        0,
        "None",
        "Final = 0"
    );

    focusField("price");

}