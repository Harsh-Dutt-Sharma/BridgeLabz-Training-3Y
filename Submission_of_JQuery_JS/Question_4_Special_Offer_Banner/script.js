"use strict";

/*
 * Q4 - Special Offer Banner
 * jQuery methods hide, show, slideToggle, fadeToggle and fade effects
 * are used to demonstrate different ways of displaying banners.
 */

$(document).ready(function () {
    let currentBanner = 0;
    const banners = $(".banner");

    $("#hide").click(function () {
        // Hide the banner currently selected.
        $(banners[currentBanner]).hide();
    });

    $("#show").click(function () {
        banners.show();
    });

    $("#slide").click(function () {
        banners.slideToggle();
    });

    $("#fade").click(function () {
        banners.fadeToggle();
    });

    // Rotate banners every five seconds.
    banners.hide();
    $(banners[0]).fadeIn();

    setInterval(function () {
        banners.eq(currentBanner).fadeOut(400, function () {
            currentBanner = (currentBanner + 1) % banners.length;
            banners.eq(currentBanner).fadeIn(400);
        });
    }, 5000);
});
