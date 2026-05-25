const countDisplay = document.getElementById('count-display');
const incrementBtn = document.getElementById('increment-btn');
const decrementBtn = document.getElementById('decrement-btn');
const resetBtn = document.getElementById('reset-btn');

let countValue = parseInt(localStorage.getItem('countValue')) || 0;
updateUI();

function updateUI() {
    // 1. Display the current value
    countDisplay.textContent = countValue;
    if (countValue > 10) {
        countDisplay.classList.add('positive-high');
    } else {
        countDisplay.classList.remove('positive-high');
    }
    localStorage.setItem('countValue', countValue);
}

//  * Increases the counter value by 1
function handleIncrement() {
    countValue++; updateUI();
}
//  * Decreases the counter value
function handleDecrement() {
    if (countValue > 0) {
        countValue--;  updateUI();}
}
// * Resets the counter value back to 0
function handleReset() {
    countValue = 0; updateUI();
}
incrementBtn.addEventListener('click', handleIncrement);
decrementBtn.addEventListener('click', handleDecrement);
resetBtn.addEventListener('click', handleReset);