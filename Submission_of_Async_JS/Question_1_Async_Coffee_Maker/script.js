"use strict";

/*
 * Q1 - Async Coffee Maker
 * Each step returns a Promise and resolves after a short delay.
 * A random failure is simulated to demonstrate catch().
 */

const output = document.getElementById("output");
const startButton = document.getElementById("start-button");

function delayStep(stepName) {
    return new Promise((resolve, reject) => {
        const delay = 1000 + Math.random() * 1000;

        setTimeout(() => {
            // Simulate a small chance that a step fails.
            if (Math.random() < 0.15) {
                reject(new Error(`${stepName} failed. Please try again.`));
                return;
            }

            resolve(stepName);
        }, delay);
    });
}

function boilWater() {
    return delayStep("Water boiled");
}

function brewCoffee() {
    return delayStep("Coffee brewed");
}

function pourCoffee() {
    return delayStep("Coffee poured into the cup");
}

startButton.addEventListener("click", () => {
    output.innerHTML = "<p>Starting coffee process...</p>";
    startButton.disabled = true;

    boilWater()
        .then((message) => {
            output.innerHTML += `<p>${message}</p>`;
            return brewCoffee();
        })
        .then((message) => {
            output.innerHTML += `<p>${message}</p>`;
            return pourCoffee();
        })
        .then((message) => {
            output.innerHTML += `<p>${message}</p>`;
            output.innerHTML += '<p class="success">Coffee ready for the team!</p>';
            console.log("Coffee ready for the team!");
        })
        .catch((error) => {
            output.innerHTML += `<p class="error">${error.message}</p>`;
            console.error(error.message);
        })
        .finally(() => {
            startButton.disabled = false;
        });
});
