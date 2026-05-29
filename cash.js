// DOM Elements - Inputs
const Input1000 = document.getElementById('cash1000');
const Input500 = document.getElementById('cash500');
const Input200 = document.getElementById('cash200');
const Input100 = document.getElementById('cash100');
const Input50 = document.getElementById('cash50');
const Input20 = document.getElementById('cash20');
const Input10 = document.getElementById('cash10');
const Input5 = document.getElementById('cash5');

// DOM Elements - Sub Totals
const subT1000 = document.getElementById('subTotal1000');
const subT500 = document.getElementById('subTotal500');
const subT200 = document.getElementById('subTotal200');
const subT100 = document.getElementById('subTotal100');
const subT50 = document.getElementById('subTotal50');
const subT20 = document.getElementById('subTotal20');
const subT10 = document.getElementById('subTotal10');
const subT5 = document.getElementById('subTotal5');

// DOM Elements - Grand Total & Reset
const grandSum = document.getElementById('grandTotal');
const resetbtn = document.getElementById('resetBtn');

// Function to calculate individual sub-totals
function cashCalculate() {
    const val1000 = Number(Input1000.value) || 0;
    const val500 = Number(Input500.value) || 0;
    const val200 = Number(Input200.value) || 0;
    const val100 = Number(Input100.value) || 0;
    const val50 = Number(Input50.value) || 0;
    const val20 = Number(Input20.value) || 0;
    const val10 = Number(Input10.value) || 0;
    const val5 = Number(Input5.value) || 0;

    const cashMulti1000 = 1000 * val1000;
    const cashMulti500 = 500 * val500;
    const cashMulti200 = 200 * val200;
    const cashMulti100 = 100 * val100;
    const cashMulti50 = 50 * val50;
    const cashMulti20 = 20 * val20;
    const cashMulti10 = 10 * val10;
    const cashMulti5 = 5 * val5;

    subT1000.textContent = cashMulti1000;
    subT500.textContent = cashMulti500;
    subT200.textContent = cashMulti200;
    subT100.textContent = cashMulti100;
    subT50.textContent = cashMulti50;
    subT20.textContent = cashMulti20;
    subT10.textContent = cashMulti10;
    subT5.textContent = cashMulti5;

    // প্রতিবার সাব-টোটাল হিসাব হওয়ার পর স্বয়ংক্রিয়ভাবে গ্র্যান্ড টোটাল হিসাব হবে
    grandSumField();
}

// Function to calculate grand total
function grandSumField() {
    const Note1000 = Number(subT1000.textContent) || 0;
    const Note500 = Number(subT500.textContent) || 0;
    const Note200 = Number(subT200.textContent) || 0;
    const Note100 = Number(subT100.textContent) || 0;
    const Note50 = Number(subT50.textContent) || 0;
    const Note20 = Number(subT20.textContent) || 0;
    const Note10 = Number(subT10.textContent) || 0;
    const Note5 = Number(subT5.textContent) || 0;

    const totalSum = Note1000 + Note500 + Note200 + Note100 + Note50 + Note20 + Note10 + Note5;
    
    // আপনার আগের কোডে এখানে 'SumShow' ছিল যা ডিফাইন করা ছিল না। এখন এটি 'grandSum' এ সেট করা হয়েছে।
    grandSum.textContent = totalSum;
}

// Function to reset all fields
function resetFild() {
    Input1000.value = '';
    Input500.value = '';
    Input200.value = '';
    Input100.value = '';
    Input50.value = '';
    Input20.value = '';
    Input10.value = '';
    Input5.value = '';

    subT1000.textContent = '0';
    subT500.textContent = '0';
    subT200.textContent = '0';
    subT100.textContent = '0';
    subT50.textContent = '0';
    subT20.textContent = '0';
    subT10.textContent = '0';
    subT5.textContent = '0';
    
    // রিসেট করার সময় গ্র্যান্ড টোটালও ০ হয়ে যাবে
    grandSum.textContent = '0';
}

// Event Listeners
resetbtn.addEventListener('click', resetFild);

Input1000.addEventListener('input', cashCalculate);
Input500.addEventListener('input', cashCalculate);
Input200.addEventListener('input', cashCalculate);
Input100.addEventListener('input', cashCalculate);
Input50.addEventListener('input', cashCalculate);
Input20.addEventListener('input', cashCalculate);
Input10.addEventListener('input', cashCalculate);
Input5.addEventListener('input', cashCalculate);