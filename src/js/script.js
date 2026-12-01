// *** LIGHTBOX ***
const LIGHTBOX = document.querySelector("#lightbox"); 
const LIGHTBOXIMG =("#lightbox img");
LIGHTBOXIMG.addEventLisstener("click", () => lightbox.close());
document.body.addEventListener("click", (evt) => {
    if (!evt.target.matches("[data-full-img]")) return;
    LIGHTBOX.src = evt.target.dataset.fullImg;
    LIGHTBOXIMG.showModal();
    });