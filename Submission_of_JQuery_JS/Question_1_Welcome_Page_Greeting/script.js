"use strict";

/*
 * Q1 - Welcome Page Greeting
 * jQuery is used to update text, toggle a message, and handle clicks.
 */

// Set a greeting according to the current hour.
$(document).ready(function () {
    const hour = new Date().getHours();
    let greetingText;

    if (hour < 12) {
        greetingText = "Good Morning!";
    } else if (hour < 18) {
        greetingText = "Good Afternoon!";
    } else {
        greetingText = "Good Evening!";
    }

    $("#greeting").text(greetingText);

    // Change the greeting to a motivational quote.
    $("#change-greeting").click(function () {
        $("#greeting").text("Believe in yourself and keep moving forward!");
    });

    // Toggle the welcome message's visibility.
    $("#toggle-message").click(function () {
        $("#welcome-message").toggle();
    });

    // Show an alert when the greeting heading is clicked.
    $("#greeting").click(function () {
        alert("Hello! Have a wonderful day.");
    });

    // Alert button also displays a greeting.
    $("#greeting-alert").click(function () {
        alert($("#greeting").text());
    });
});
