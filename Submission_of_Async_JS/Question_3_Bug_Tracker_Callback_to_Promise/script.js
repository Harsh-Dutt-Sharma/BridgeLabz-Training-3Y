"use strict";

/*
 * Q3 - Bug Tracker: Callback to Promise Migration
 * getBugs() wraps the asynchronous operation in a Promise.
 * A boolean simulates whether the API request succeeds or fails.
 */

const bugs = ["UI glitch", "API timeout", "Login failure"];
const fetchButton = document.getElementById("fetch-button");
const output = document.getElementById("output");

function getBugs() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            const apiFails = Math.random() < 0.3;

            if (apiFails) {
                reject(new Error("Bug API request failed."));
            } else {
                resolve(bugs);
            }
        }, 1000);
    });
}

fetchButton.addEventListener("click", () => {
    output.innerHTML = "<p>Fetching bugs...</p>";
    fetchButton.disabled = true;

    getBugs()
        .then((bugList) => {
            console.table(bugList);

            const table = document.createElement("table");
            const heading = document.createElement("thead");
            heading.innerHTML = "<tr><th>#</th><th>Bug</th></tr>";
            table.appendChild(heading);

            const body = document.createElement("tbody");

            bugList.forEach((bug, index) => {
                const row = document.createElement("tr");
                row.innerHTML = `<td>${index + 1}</td><td>${bug}</td>`;
                body.appendChild(row);
            });

            table.appendChild(body);
            output.innerHTML = "";
            output.appendChild(table);
        })
        .catch((error) => {
            output.innerHTML = `<p class="error">${error.message}</p>`;
            console.error(error.message);
        })
        .finally(() => {
            fetchButton.disabled = false;
        });
});
