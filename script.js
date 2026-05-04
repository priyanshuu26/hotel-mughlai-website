const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
  direction: "vertical",
  gestureDirection: "vertical",
  smooth: true,
  mouseMultiplier: 1,
  smoothTouch: false,
  touchMultiplier: 2,
  infinite: false,
});

lenis.on("scroll", () => {});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

function slider1() {
  let splides = $(".slider1");
  for (let i = 0, splideLength = splides.length; i < splideLength; i++) {
    new Splide(splides[i], {
      // Desktop on down
      perPage: 3,
      perMove: 1,
      focus: 0, // 0 = left and 'center' = center
      type: "slide", // 'loop' or 'slide'
      gap: "8px", // space between slides
      arrows: "false", // 'slider' or false
      pagination: "slider", // 'slider' or false
      speed: 800, // transition speed in miliseconds
      dragAngleThreshold: 60, // default is 30
      autoWidth: false, // for cards with differing widths
      rewind: false, // go back to beginning when reach end
      rewindSpeed: 600,
      waitForTransition: false,
      updateOnMove: true,
      trimSpace: true, // true removes empty space from end of list
      breakpoints: {
        991: {
          // Tablet
          perPage: 2,
          gap: "12px",
        },
        767: {
          // Mobile Landscape
          perPage: 1,
          gap: "6px",
        },
        479: {
          // Mobile Portrait
          perPage: 1,
          gap: "4px",
        },
      },
    }).mount();
  }
}
slider1();

var Webflow = Webflow || [];
Webflow.push(function () {
  window.addEventListener("resize", function () {
    window.Webflow.require("lottie").lottie.resize();
  });
});


/* --- New Header Color Logic from Head --- */

  document.addEventListener("DOMContentLoaded", () => {
    const header = document.querySelector(".header");
    const hamburger = document.querySelector(".hamburger_menu");
    if (!header || !hamburger) return;

    const hero = document.getElementById("hero-section");
    const storeHero = document.getElementById("diff-hero");
    const storeDiff = document.getElementById("store-diff");
    const productSection = document.getElementById("product-section");

    const classes = ["is-colored", "is-colored-diff", "store_h", "store_pr"];
    let isScrollColored = false;
    let isManualColored = false;

    function addObserver(target, className) {
      if (!target) return;
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry.isIntersecting) {
          classes.forEach(c => header.classList.remove(c));
          header.classList.add(className);
          isScrollColored = true;
        } else {
          header.classList.remove(className);
          isScrollColored = false;
        }
      }, { threshold: 0 });
      observer.observe(target);
    }

    addObserver(hero, "is-colored");
    addObserver(storeHero, "is-colored-diff");
    addObserver(storeDiff, "store_h");
    addObserver(productSection, "store_pr");

    hamburger.addEventListener("click", () => {
      if (isScrollColored) return;
      if (isManualColored) {
        classes.forEach(c => header.classList.remove(c));
        isManualColored = false;
        return;
      }
      let classToAdd = null;
      if (hero) classToAdd = "is-colored";
      if (storeHero) classToAdd = "is-colored-diff";
      if (storeDiff) classToAdd = "store_h";
      if (productSection) classToAdd = "store_pr";
      if (classToAdd) {
        header.classList.add(classToAdd);
        isManualColored = true;
      }
    });
  });

