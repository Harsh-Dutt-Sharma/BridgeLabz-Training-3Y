"use strict";

/*
 * Q3 - Interactive FAQ
 * Click toggles an answer, hover changes question color via CSS,
 * and double-click collapses all answers.
 */

$(document).ready(function () {
    $(".question").click(function () {
        $(this).next(".answer").slideToggle();
    });

    $(".question").dblclick(function () {
        $(".answer").slideUp();
    });

    // Focus and blur demonstrate focus-related parent styling.
    $(".answer").attr("tabindex", "0");

    $(".answer").focus(function () {
        $(this).parent(".faq").addClass("focused");
    });

    $(".answer").blur(function () {
        $(this).parent(".faq").removeClass("focused");
    });
});
