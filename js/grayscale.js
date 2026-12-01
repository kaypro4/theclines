/*!
 * Start Bootstrap - Grayscale Bootstrap Theme (http://startbootstrap.com)
 * Code licensed under the Apache License v2.0.
 * For details, see http://www.apache.org/licenses/LICENSE-2.0.
 */

// jQuery to collapse the navbar on scroll
$(window).scroll(function() {
    if ($(".navbar").offset().top > 50) {
        $(".navbar-fixed-top").addClass("top-nav-collapse");
    } else {
        $(".navbar-fixed-top").removeClass("top-nav-collapse");
    }
});

// jQuery for page scrolling feature - requires jQuery Easing plugin
$(function() {
    $('a.page-scroll').bind('click', function(event) {
        var $anchor = $(this);
        $('html, body').stop().animate({
            scrollTop: $($anchor.attr('href')).offset().top
        }, 1500, 'easeInOutExpo');
        event.preventDefault();
    });
});

// Closes the Responsive Menu on Menu Item Click
$('.navbar-collapse ul li a').click(function() {
    $('.navbar-toggle:visible').click();
});

// Highlight the last nav link at the bottom of the page. The last section is
// too short to scroll to the top, and Bootstrap's own bottom-of-page check
// misses by a fraction of a pixel. Bound on load so it runs after scrollspy's
// own scroll handler.
$(window).on('load', function() {
    $(window).on('scroll', function() {
        var spy = $('body').data('bs.scrollspy');
        if (!spy || !spy.targets.length) return;
        var atBottom = $(window).scrollTop() + $(window).height() >= $(document).height() - 2;
        var last = spy.targets[spy.targets.length - 1];
        if (atBottom && spy.activeTarget !== last) {
            spy.activate(last);
        }
    });
});
