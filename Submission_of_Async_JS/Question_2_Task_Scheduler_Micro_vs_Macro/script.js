"use strict";

/*
 * Q2 - Task Scheduler: Micro vs Macro Challenge
 *
 * Expected order:
 * Start
 * Synchronous log
 * End
 * Promise microtask
 * setTimeout macrotask
 *
 * Microtasks (such as Promise callbacks) are processed after the current
 * synchronous script finishes and before the event loop takes the next
 * macrotask (such as a setTimeout callback).
 */

const runButton = document.getElementById("run-button");
const output = document.getElementById("output");

runButton.addEventListener("click", () => {
    output.innerHTML = "";
    const messages = [];

    function logMessage(message) {
        messages.push(message);
        const listItem = document.createElement("li");
        listItem.textContent = message;
        output.appendChild(listItem);
        console.log(message);
    }

    logMessage("Start");

    setTimeout(() => {
        logMessage("setTimeout callback (macrotask)");
    }, 0);

    Promise.resolve().then(() => {
        logMessage("Promise callback (microtask)");
    });

    logMessage("Synchronous log");
    logMessage("End");
});
