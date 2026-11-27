"use strict";

/*
 * Q4 - DevOps Delay: Async Timeout Race
 * Server A takes 2 seconds and Server B takes 3 seconds.
 * Promise.all() waits for both. Promise.race() settles with the first.
 * Each server has a small chance of failing.
 */

const deployButton = document.getElementById("deploy-button");
const output = document.getElementById("output");

function serverResponse(serverName, delay) {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (Math.random() < 0.15) {
                reject(new Error(`${serverName} deployment failed.`));
                return;
            }

            resolve(`${serverName} responded successfully`);
        }, delay);
    });
}

deployButton.addEventListener("click", () => {
    output.innerHTML = "<p>Deployment started...</p>";
    deployButton.disabled = true;

    const serverA = serverResponse("Server A", 2000);
    const serverB = serverResponse("Server B", 3000);

    // Promise.all() completes only when both Promises fulfill.
    Promise.all([serverA, serverB])
        .then((responses) => {
            output.innerHTML += `
                <p>${responses[0]}</p>
                <p>${responses[1]}</p>
                <p><strong>Deployment completed for all servers</strong></p>
            `;
        })
        .catch((error) => {
            output.innerHTML += `<p class="error">Promise.all: ${error.message}</p>`;
        });

    // Promise.race() settles when the first Promise settles.
    Promise.race([
        serverResponse("Server A (race)", 2000),
        serverResponse("Server B (race)", 3000)
    ])
        .then((response) => {
            output.innerHTML += `<p><strong>Fastest response:</strong> ${response}</p>`;
        })
        .catch((error) => {
            output.innerHTML += `<p class="error">Promise.race: ${error.message}</p>`;
        })
        .finally(() => {
            deployButton.disabled = false;
        });
});
