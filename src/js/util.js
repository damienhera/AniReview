///Common Functions used throughout the website
export const apiUrl = "https://api.tenrai.org/v1";
//Fetch Data
export async function fetchData(url) {
  try {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Fetch error:", error);
    return null;
  }
}

////////////////////////////////////////////////////////
// DISPLAY DATA
////////////////////////////////////////////////////////

export function displayData(containerId, data, type) {
  const container = document.getElementById(containerId);
  if (!container) {
    console.error(`Container ${containerId} not found.`);
    return;
  }

  container.innerHTML = "";

  for (const item of data) {
    // Main card
    const cardContainer = document.createElement("div");
    cardContainer.classList.add("card-container");

    // Store ID and type
    cardContainer.dataset.id = item.mal_id;
    cardContainer.dataset.type = type;

    // Image
    const image = document.createElement("img");
    image.classList.add("car-img");

    image.src = item.images?.jpg?.image_url || "../img/placeholder.png";
    image.alt = item.title || "Anime or manga poster";

    // Title
    const title = document.createElement("h3");

    const titleTxt = item.title_english || item.title || "Unknown";

    title.textContent = limitTitle(titleTxt);

    // Add elements to card
    cardContainer.append(image, title);

    // Add card to container
    container.appendChild(cardContainer);
  }
}

////////////////////////////////////////////////////////
// LIMIT TITLE LENGTH
////////////////////////////////////////////////////////

export function limitTitle(title) {
  const maxLength = 40;

  if (title.length > maxLength) {
    return title.slice(0, maxLength) + "...";
  }

  return title;
}

////////////////////////////////////////////////////////
// DUPLICATE CARDS
////////////////////////////////////////////////////////

export function duplicateCards(containerId) {
  const container = document.getElementById(containerId);

  if (!container || container.dataset.duplicated === "true") {
    return;
  }

  // Clone existing cards inside the same carousel
  const cards = Array.from(container.children);

  cards.forEach((card) => {
    const clone = card.cloneNode(true);

    clone.setAttribute("aria-hidden", "true");

    container.appendChild(clone);
  });

  container.dataset.duplicated = "true";
}

////////////////////////////////////////////////////////
// CARD CLICK EVENTS
////////////////////////////////////////////////////////

export function setupCardNavigation() {
  // Event delegation
  document.querySelectorAll(".carousel").forEach((carousel) => {
    carousel.addEventListener("click", (event) => {
      const card = event.target.closest(".card-container");

      if (!card) return;

      const id = card.dataset.id;
      const type = card.dataset.type;

      if (!id || !type) return;

      window.location.href = `detailPage.html?type=${type}&id=${id}`;
    });
  });
}

////////////////////////////////////////////////////////
// CAROUSEL CONTROLS
////////////////////////////////////////////////////////

export function setupCarouselControls() {
  document.querySelectorAll(".carousel-wrapper").forEach((wrapper) => {
    const carousel = wrapper.querySelector(".carousel");

    const leftArrow = wrapper.querySelector(".left");
    const rightArrow = wrapper.querySelector(".right");

    if (!carousel || !leftArrow || !rightArrow) return;

    let autoScroll;
    let resumeTimer;

    // Automatic scrolling
    function startAutoScroll() {
      clearInterval(autoScroll);

      autoScroll = setInterval(() => {
        const halfWidth = carousel.scrollWidth / 2;

        if (carousel.scrollLeft >= halfWidth - 5) {
          carousel.scrollTo({
            left: 0,
            behavior: "instant",
          });
        } else {
          carousel.scrollBy({
            left: 200,
            behavior: "smooth",
          });
        }
      }, 2500);
    }

    // Manual scrolling
    function scrollCarousel(direction) {
      clearInterval(autoScroll);
      clearTimeout(resumeTimer);

      const halfWidth = carousel.scrollWidth / 2;

      // Move to end when scrolling backwards from start
      if (direction === -1 && carousel.scrollLeft <= 5) {
        carousel.scrollTo({
          left: halfWidth,
          behavior: "instant",
        });
      }

      carousel.scrollBy({
        left: direction * 200,
        behavior: "smooth",
      });

      // Resume automatic scrolling
      resumeTimer = setTimeout(() => {
        startAutoScroll();
      }, 3000);
    }

    // Arrow listeners
    leftArrow.addEventListener("click", () => {
      scrollCarousel(-1);
    });

    rightArrow.addEventListener("click", () => {
      scrollCarousel(1);
    });

    // Start automatic scrolling
    startAutoScroll();
  });
}
