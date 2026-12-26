// The macOS download URL is in the data-href attribute of each
// [data-mac-download] link in index.html (both buttons). Without one the
// buttons render as a "Coming soon" state instead of a link that goes
// nowhere.
//
// The first-launch steps only matter to someone taking the macOS build, so
// they stay hidden until then: the click still starts the download, and the
// page shows the steps and scrolls to them.
const firstLaunch = document.getElementById("mac-first-launch");
document.querySelectorAll("[data-mac-download]").forEach((link) => {
  const url = link.dataset.href;
  if (url) {
    link.href = url;
    link.addEventListener("click", () => {
      firstLaunch.hidden = false;
      // After the click has been handled, so the download is already under way.
      setTimeout(() => {
        firstLaunch.scrollIntoView({ behavior: "smooth", block: "start" });
        firstLaunch.focus({ preventScroll: true });
      });
    });
    return;
  }
  link.classList.add("is-unavailable");
  link.setAttribute("aria-disabled", "true");
  link.title = "The macOS build isn't available yet";
  link.textContent += " (coming soon)";
  link.addEventListener("click", (event) => event.preventDefault());
});

// Discourages casual saving of the product screenshots: no right-click menu
// and no drag-out on images. This can't stop anyone determined (they can
// still read the file from the network tab), it only removes the easy paths.
// The QR code is left alone, it is there to be shared.
document.querySelectorAll("img:not(.qr)").forEach((img) => {
  img.draggable = false;
  img.addEventListener("contextmenu", (event) => event.preventDefault());
});
