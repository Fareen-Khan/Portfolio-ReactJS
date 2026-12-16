// Fades [data-reveal] elements in as they scroll into view. The hidden initial
// state only exists under html.js (see global.css), so without JS, or with
// reduced motion, everything is simply visible.
const items = document.querySelectorAll<HTMLElement>("[data-reveal]");

if (!("IntersectionObserver" in window)) {
  items.forEach((el) => el.classList.add("is-revealed"));
} else {
  const io = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-revealed");
        io.unobserve(entry.target);
      }
    },
    { threshold: 0.15 },
  );
  items.forEach((el) => io.observe(el));
}
