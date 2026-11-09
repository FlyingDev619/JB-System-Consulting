$(".hero-gallery").slick({
  infinite: true,
  arrows: false,
  dots: false,
  autoplay: true,
  autoplaySpeed: 1000,
  variableWidth: true,
  slidesToShow: 1,
  slidesToScroll: 2,
});

$(".brand").slick({
  infinite: true,
  arrows: false,
  dots: false,
  autoplay: true,
  autoplaySpeed: 500,
  variableWidth: true,
  slidesToShow: 1,
  slidesToScroll: 2,
});

$(".testimonial-body .slick").slick({
  infinite: true,
  centerMode: true,
  slidesToShow: 3,
  slidesToScroll: 1,
  arrows: false,
  dots: false,
  //   autoplay: true,
  //   autoplaySpeed: 1000,
  pauseOnHover: false,
  pauseOnFocus: false,
});
