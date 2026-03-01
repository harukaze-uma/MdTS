(() => {
  const modal = document.getElementById("planModal");
  const modalContent = modal?.querySelector(".plan-modal-content");
  const closeBtn = document.getElementById("planClose");
  const titleEl = document.getElementById("planModalTitle");
  const priceEl = document.getElementById("planModalPrice");
  const galleryEl = document.getElementById("planModalGallery");

  if (!modal || !closeBtn || !titleEl || !galleryEl) return;

  const plans = {
    selene: {
      title: "Selene Plan",
      price: "¥1,980 / 月",
      images: ["assets/img/plan-selene-1.jpg"]
    },
    diana: {
      title: "Diana Plan",
      price: "¥3,480 / 月",
      images: ["assets/img/plan-diana-1.jpg"]
    },
    athena: {
      title: "Athena Plan",
      price: "¥5,980 / 月",
      images: ["assets/img/plan-athena-1.jpg"]
    }
  };

  let lastFocused = null;

  function openModal(key){
    const data = plans[key];
    if (!data) return;

    lastFocused = document.activeElement;

    titleEl.textContent = data.title;
    priceEl.textContent = data.price || "";

    galleryEl.innerHTML = "";
    data.images.forEach((src, idx) => {
      const figure = document.createElement("figure");
      figure.className = "plan-modal-figure";

      const img = document.createElement("img");
      img.src = src;
      img.alt = `${data.title} のお届け例 ${idx+1}`;
      img.loading = "lazy";
      figure.appendChild(img);

      galleryEl.appendChild(figure);
    });

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");

    // focus
    closeBtn.focus({ preventScroll: true });
    document.body.style.overflow = "hidden";
  }

  function closeModal(){
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") {
      lastFocused.focus({ preventScroll: true });
    }
  }

  // click handlers on plan cards
  document.querySelectorAll(".plan").forEach((card) => {
    card.setAttribute("tabindex","0");
    card.setAttribute("role","button");

    const key = ["selene","diana","athena"].find(k => card.classList.contains(k));
    if (!key) return;

    card.addEventListener("click", (e) => {
      // allow clicking button inside without double action
      const target = e.target;
      if (target && target.closest && target.closest("a,button,input,select,textarea")) {
        // still open if it's the plan CTA button
        if (target.closest(".plan-cta")) {
          e.preventDefault();
          openModal(key);
        }
        return;
      }
      openModal(key);
    });

    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openModal(key);
      }
    });
  });

  closeBtn.addEventListener("click", closeModal);

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("is-open")) {
      closeModal();
    }
  });

  // simple focus trap
  modal.addEventListener("keydown", (e) => {
    if (e.key !== "Tab" || !modal.classList.contains("is-open")) return;

    const focusables = modal.querySelectorAll(
      'button,[href],input,select,textarea,[tabindex]:not([tabindex="-1"])'
    );
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (!first || !last) return;

    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
})();
