"use strict";

/*
 * Q5 - Frontend Rush: Avoiding Callback Hell
 * The first version uses nested callbacks to show callback hell.
 * The second version uses async/await for a flatter, clearer sequence.
 */

const output = document.getElementById("output");
const callbackButton = document.getElementById("callback-button");
const asyncButton = document.getElementById("async-button");

function runStage(stageName, callback) {
    setTimeout(() => {
        console.log(stageName);
        callback();
    }, 1000);
}

function runCallbackPipeline() {
    output.innerHTML = "<p>Callback pipeline started...</p>";

    // Nested callbacks make the sequence increasingly difficult to read.
    runStage("Design", () => {
        output.innerHTML += "<p>Design</p>";

        runStage("Build", () => {
            output.innerHTML += "<p>Build</p>";

            runStage("Test", () => {
                output.innerHTML += "<p>Test</p>";

                runStage("Deploy", () => {
                    output.innerHTML += "<p>Deploy</p>";

                    runStage("Celebrate", () => {
                        output.innerHTML += '<p class="success">Pipeline completed!</p>';
                    });
                });
            });
        });
    });
}

function stagePromise(stageName) {
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log(stageName);
            output.innerHTML += `<p>${stageName}</p>`;
            resolve();
        }, 1000);
    });
}

async function runAsyncPipeline() {
    output.innerHTML = "<p>Async/await pipeline started...</p>";

    // Each await pauses this function until the stage Promise resolves.
    // This makes asynchronous steps look like a simple sequential flow.
    await stagePromise("Design");
    await stagePromise("Build");
    await stagePromise("Test");
    await stagePromise("Deploy");
    await stagePromise("Celebrate");

    output.innerHTML += '<p class="success">Pipeline completed!</p>';
}

callbackButton.addEventListener("click", runCallbackPipeline);
asyncButton.addEventListener("click", runAsyncPipeline);

/*
 * async/await improves readability because the steps appear in order,
 * reduce deeply nested callbacks, and make error handling with try/catch
 * easier to understand and maintain.
 */
