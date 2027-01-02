
/* =====================================
   RIDE & DRIVE - HERO INTERACTION
===================================== */

const hero = document.querySelector("#hero");

if (hero) {

  const desktopPointer = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  );

  const reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  if (desktopPointer.matches && !reducedMotion.matches) {

    hero.addEventListener("pointermove", (event) => {

      const rect = hero.getBoundingClientRect();

      const x = (event.clientX - rect.left) / rect.width;
      const y = (event.clientY - rect.top) / rect.height;

      const moveX = x - 0.5;
      const moveY = y - 0.5;

      // Background movement
      hero.style.setProperty(
        "--bg-x", `${-moveX * 14}px`
      );

      hero.style.setProperty(
        "--bg-y", `${-moveY * 14}px`
      );

      // Car movement
      hero.style.setProperty(
        "--car-x", `${moveX * 24}px`
      );

      hero.style.setProperty(
        "--car-y", `${moveY * 12}px`
      );

      // Bike movement
      hero.style.setProperty(
        "--bike-x", `${moveX * 40}px`
      );

      hero.style.setProperty(
        "--bike-y", `${moveY * 20}px`
      );

      // Cursor light position
      hero.style.setProperty(
        "--glow-x", `${x * 100}%`
      );

      hero.style.setProperty(
        "--glow-y", `${y * 100}%`
      );

    });

    // Reset the scene when mouse leaves
    hero.addEventListener("pointerleave", () => {

      const properties = [
        "--bg-x",
        "--bg-y",
        "--car-x",
        "--car-y",
        "--bike-x",
        "--bike-y"
      ];

      properties.forEach(property => {
        hero.style.setProperty(property, "0px");
      });

      hero.style.setProperty("--glow-x", "50%");
      hero.style.setProperty("--glow-y", "50%");

    });

  }

}
