$(' .owl-carousel').owlCarousel({
    loop: true,
    margin: 10,
    nav: false,
    dots:false,
    responsive: {
        0: {
            items: 1
        },
        600: {
            items: 3
        },
        1000: {
            items: 1
        }
    }
})
$(' .owl-carousel').owlCarousel({
    loop: true,
    margin: 10,
    nav: true,
    responsive: {
        0: {
            items: 1
        },
        600: {
            items: 3
        },
        1000: {
            items: 3
        }
    }
})
$('.monu ').owlCarousel({
    loop: true,
    margin: 10,
    nav: true,
    responsive: {
        0: {
            item1: 1
        },
        600: {
            item1: 2
        },
        1000: {
            item1: 3
        }
    }
})

