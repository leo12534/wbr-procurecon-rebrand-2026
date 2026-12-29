/********************************
 Homepage
********************************/

// Testimonials - equal slide heights so the carousel doesn't jump
function setTestimonialHeights() {
  var slides = $('#carousel-testimonials .carousel-item');
  var maxHeight = 0;
  slides.css('min-height', '').each(function () {
    var slide = $(this);
    var hidden = !slide.hasClass('active');
    if (hidden) slide.css({ display: 'block', visibility: 'hidden' });
    maxHeight = Math.max(maxHeight, slide.outerHeight());
    if (hidden) slide.css({ display: '', visibility: '' });
  });
  slides.css('min-height', maxHeight + 'px');
}

$(window).on('load', setTestimonialHeights);

var testimonialResize;
$(window).on('resize', function () {
  clearTimeout(testimonialResize);
  testimonialResize = setTimeout(setTestimonialHeights, 150);
});
