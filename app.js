// Get billing buttons
const buttons = {
    monthly: document.getElementById("monthly"),
    yearly: document.getElementById("yearly")
};

// Get all price elements
const prices = document.querySelectorAll(".price");

// Get all billing labels
const units = document.querySelectorAll(".unit");

// Function to change billing period
function setPeriod(period) {

    // Change all prices
    prices.forEach(function (price) {
        price.textContent = price.dataset[period];
    });

    // Change billing labels
    units.forEach(function (unit) {
        unit.textContent = period === "monthly"
            ? "per month"
            : "per year";
    });

    // Update button states
    Object.keys(buttons).forEach(function (key) {

        // Update accessibility state
        buttons[key].setAttribute(
            "aria-pressed",
            String(key === period)
        );

        // Update active class
        buttons[key].classList.toggle(
            "active",
            key === period
        );
    });
}

// Monthly button click
buttons.monthly.addEventListener("click", function () {
    setPeriod("monthly");
});

// Yearly button click
buttons.yearly.addEventListener("click", function () {
    setPeriod("yearly");
});

// Show monthly prices when page loads
setPeriod("monthly");