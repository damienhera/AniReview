import {
  apiUrl,
  fetchData,
  displayData,
  duplicateCards,
  setupCardNavigation,
  setupCarouselControls,
} from "./util.js"; //import functions

////////////////////////////////////////////////////////
// INITIALISE ANIME PAGE
////////////////////////////////////////////////////////

document.addEventListener("DOMContentLoaded", () => {
  setTopAnime();
  setSeasonalAnime();
  setTrendingAnime();

  //carousel setup
  setupCardNavigation();
  setupCarouselControls();
});

////////////////////////////////////////////////////////
// TOP ANIME
////////////////////////////////////////////////////////

async function setTopAnime() {
  const result = await fetchData(`${apiUrl}/top/anime?limit=20`);

  if (!result) return;

  displayData("top-container", result.data, "anime");

  duplicateCards("top-container");
}

////////////////////////////////////////////////////////
// SEASONAL ANIME
////////////////////////////////////////////////////////

async function setSeasonalAnime() {
  const date = new Date();

  const year = date.getFullYear();
  const month = date.getMonth();

  let season;

  if (month <= 2) {
    season = "winter";
  } else if (month <= 5) {
    season = "spring";
  } else if (month <= 8) {
    season = "summer";
  } else {
    season = "fall";
  }

  const result = await fetchData(
    `${apiUrl}/seasons/${year}/${season}?limit=20`,
  );

  if (!result) return;

  displayData("seasonal-container", result.data, "anime");

  duplicateCards("seasonal-container");
}

////////////////////////////////////////////////////////
// TRENDING ANIME
////////////////////////////////////////////////////////

async function setTrendingAnime() {
  const result = await fetchData(`${apiUrl}/anime/trending?limit=20`);

  if (!result) return;

  displayData("trending-container", result.data, "anime");

  duplicateCards("trending-container");
}
