document.addEventListener("DOMContentLoaded", function () {

    const partnersSwiper = new Swiper(".partners__slider", {
        slidesPerView: "auto",
        spaceBetween: 20,
        centeredSlides: false,
        loop: true,

        autoplay: {
            delay: 3000,
            disableOnInteraction: false,
        },

        simulateTouch: true,
        grabCursor: true,

        touchRatio: 0.6,
        touchAngle: 45,
        navigation: {
            nextEl: '.partners__slider .navigation__nav-next',
            prevEl: '.partners__slider .navigation__nav-prev',
        },

        freeMode: {
            enabled: true,
            momentum: true,
            momentumRatio: 2,
            momentumBounce: true,
            momentumBounceRatio: 1,
            momentumVelocityRatio: 2,
            sticky: true,
        },

        speed: 600,
        resistanceRatio: 0.6,

        breakpoints: {
            320: {
                slidesPerView: 1.5,
                freeMode: {
                    enabled: true,
                    momentum: true,
                    momentumRatio: 3,
                    sticky: true,
                },
                speed: 800,
            },
            850: {
                slidesPerView: 2.5,
                freeMode: {
                    enabled: true,
                    momentum: true,
                    momentumRatio: 2,
                },
            },
            1300: {
                slidesPerView: 3.5,
                freeMode: {
                    enabled: true,
                    momentum: true,
                    momentumRatio: 2,
                },
            },
            1600: {
                slidesPerView: 4.5,
                freeMode: {
                    enabled: true,
                    momentum: true,
                    momentumRatio: 2,
                },
            },
            1900: {
                slidesPerView: 5.5,
                freeMode: {
                    enabled: true,
                    momentum: true,
                    momentumRatio: 2,
                },
            },
        },
    });

});
