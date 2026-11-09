function toggleHamburger() {
  document.getElementsByClassName("hamburger")[0].classList.toggle("active");
  document.getElementsByClassName("sidebar")[0].classList.toggle("active");
}

function toggleAccordion(index) {
  document
    .getElementsByClassName("accordion")
    [index].classList.toggle("active");
  document
    .getElementsByClassName("main-body")
    [index].classList.toggle("active");
  document
    .getElementsByClassName("accordion-button")
    [index].classList.toggle("active");
}

window.onclick = function(event) {
  // Add event listener on window
  // Check if you have to hide dropdown
  if (
    event.target.matches(".hamburger") ||
    event.target.matches(".hamburger-default")
  ) {
    return;
  }
  if (
    document
      .getElementsByClassName("sidebar")[0]
      .classList.contains("active") &&
    !event.target.matches(".sidebar")
  ) {
    toggleHamburger();
  }
};
