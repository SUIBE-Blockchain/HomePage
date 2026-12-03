(function ($) {
    'use strict';

    $(function () {
        $('span.menu').on('click', function () {
            $('.top-menu').slideToggle('slow');
        });

        if ($.fn.magnificPopup) {
            $('.popup-with-zoom-anim').magnificPopup({
                type: 'inline',
                fixedContentPos: false,
                fixedBgPos: true,
                overflowY: 'auto',
                closeBtnInside: true,
                preloader: false,
                midClick: true,
                removalDelay: 300,
                mainClass: 'my-mfp-zoom-in'
            });
        }

        $('.scroll').on('click', function (event) {
            var target = this.hash && document.getElementById(this.hash.slice(1));
            if (target) {
                event.preventDefault();
                $('html,body').animate({ scrollTop: $(target).offset().top }, 1000);
            }
        });

        if ($.fn.UItoTop) {
            $().UItoTop({ easingType: 'easeOutQuart' });
        }
    });
})(jQuery);
