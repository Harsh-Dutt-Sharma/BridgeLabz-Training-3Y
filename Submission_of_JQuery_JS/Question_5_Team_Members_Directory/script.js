"use strict";

/*
 * Q5 - Team Members Directory
 * jQuery traversal methods such as next(), children(), parent(), and find()
 * are used to interact with the team structure.
 */

$(document).ready(function () {
    // Clicking a manager highlights their direct reports.
    $(".manager h3").click(function () {
        const team = $(this).parent().parent();

        team.find(".report").toggleClass("highlight");
    });

    // Hover over an employee to show contact information using next().
    $(".employee h3").hover(
        function () {
            $(this).next(".contact").show();
        },
        function () {
            $(this).next(".contact").hide();
        }
    );

    // Clicking a department title changes the background of its members.
    $(".department-title").click(function () {
        $(this).next(".team").children(".employee").toggleClass("highlight");
    });

    // Choose a random employee and highlight their siblings.
    $("#random-employee").click(function () {
        const employees = $(".employee");
        const randomIndex = Math.floor(Math.random() * employees.length);
        const selectedEmployee = $(employees[randomIndex]);

        employees.removeClass("selected");
        selectedEmployee.addClass("selected");
        selectedEmployee.siblings(".employee").addClass("highlight");
    });

    // Collapse/expand the team using parent() and find().
    $(".collapse").click(function () {
        const department = $(this).parent().parent();
        department.find(".report").toggle();
    });
});
