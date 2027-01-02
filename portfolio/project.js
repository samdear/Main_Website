document.addEventListener("click", (e) => {
  // Carousel arrows
  const arrow = e.target.closest("[data-dir]");
  if (arrow) {
    const track = arrow.closest(".carousel").querySelector(".carousel-track");
    const dir = Number(arrow.dataset.dir);
    const end = track.scrollWidth - track.clientWidth;
    let left = track.scrollLeft + dir * track.clientWidth;
    if (dir > 0 && track.scrollLeft >= end - 5) left = 0; // loop to start
    if (dir < 0 && track.scrollLeft <= 5) left = end; // loop to end
    track.scrollTo({ left, behavior: "smooth" });
  }

  // Click to enlarge
  if (e.target.matches(".zoomable")) {
    const box = document.createElement("dialog");
    box.className = "lightbox";
    const img = document.createElement("img");
    img.src = e.target.src;
    img.alt = e.target.alt;
    box.append(img);
    box.addEventListener("click", () => box.close());
    box.addEventListener("close", () => box.remove());
    document.body.append(box);
    box.showModal();
  }
});
