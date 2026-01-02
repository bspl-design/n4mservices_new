new WOW().init();

$(window).scroll(function(){
     if ($(this).scrollTop() > 100)
     {
      $('.header ').addClass("sticky");
     }
     else
     {
      $('.header').removeClass("sticky");
     
     }

});

       
$(document).ready(function() {
       $('.service-slider').owlCarousel({
            loop: true,
            margin: 20,
            nav: true,
            items: 3,
            autoplay: false,
            // duration:5000,
            dots:false,
            responsive: {
                0: {
                    items: 1.2
                },

                768: {
                    items: 2
                },

                1000: {
                    items: 2
                },
                1200: {
                    items: 3
                }
             }
        });
    
        
});
