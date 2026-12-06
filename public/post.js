// Two small things on a post page, and nothing else:
//   1. the "Contents" list marks the section you are reading;
//   2. the copy-link button copies the post's address.
// A plain file, not inline script: the CSP allows no inline script at all.
(() => {
  const links = [...document.querySelectorAll("[data-toc-link]")];
  const headings = [...document.querySelectorAll(".prose h2[id], .prose h3[id]")];

  if (links.length > 0 && headings.length > 0 && "IntersectionObserver" in window) {
    const mark = (id) => {
      for (const link of links) {
        if (link.getAttribute("href") === `#${id}`) link.setAttribute("aria-current", "true");
        else link.removeAttribute("aria-current");
      }
    };
    const visible = new Set();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target.id);
          else visible.delete(entry.target.id);
        }
        // The highest heading on screen wins; above the first, nothing is marked.
        const current = headings.find((heading) => visible.has(heading.id));
        if (current) mark(current.id);
      },
      { rootMargin: "-80px 0px -60% 0px" },
    );
    for (const heading of headings) observer.observe(heading);

    // Picking a section from the folded box closes it again.
    for (const link of document.querySelectorAll(".toc-box [data-toc-link]")) {
      link.addEventListener("click", () => link.closest("details")?.removeAttribute("open"));
    }
  }

  for (const button of document.querySelectorAll("[data-copy-link]")) {
    button.addEventListener("click", async () => {
      const done = button.querySelector("[data-copied]");
      try {
        await navigator.clipboard.writeText(window.location.href.split("#")[0]);
        if (done) {
          done.hidden = false;
          setTimeout(() => {
            done.hidden = true;
          }, 1800);
        }
      } catch {
        window.prompt("Copy this link:", window.location.href.split("#")[0]);
      }
    });
  }
})();
