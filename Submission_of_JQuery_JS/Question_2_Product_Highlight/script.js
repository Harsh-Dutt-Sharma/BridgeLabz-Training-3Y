"use strict";

/*
 * Q2 - Product Highlight
 * Click highlights a product, hover shows details, and Favorite toggles
 * a class. data attributes are used to check stock and discounts.
 */

$(document).ready(function () {
    $(".product").click(function () {
        $(".product").removeClass("highlight");
        $(this).addClass("highlight");

        if ($(this).data("stock") === "no") {
            alert("This product is currently out of stock.");
        }
    });

    $(".product").hover(
        function () {
            $(this).find(".details").show();
        },
        function () {
            $(this).find(".details").show();
        }
    );

    $(".favorite").click(function (event) {
        // Prevent the favorite click from triggering the product click.
        event.stopPropagation();

        $(this).toggleClass("selected");

        if ($(this).hasClass("selected")) {
            $(this).text("♥ Favorited");
        } else {
            $(this).text("♡ Favorite");
        }
    });
});
