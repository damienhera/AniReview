import {
  apiUrl,
  fetchData,
  displayData,
  duplicateCards,
  setupCardNavigation,
  setupCarouselControls,
} from "./util.js"; //import functions

////////////////////////////////////////////////////////
//Loading int the page

document.addEventListener("DOMContentLoaded", () => {
  console.log("index running");
  setTopAnime();
  setSeasonalAnime();
  setTrendingAnime();

  //carousel setup
  setupCardNavigation();
  setupCarouselControls();
});

////////////////////////////////////////////////////////
//top anime

async function setTopAnime() {
  const result = await fetchData(`${apiUrl}/top/anime?bypopularity`);

  if (!result) return;

  displayData("top-container", result.data, "anime");
  duplicateCards("top-container");
}

////////////////////////////////////////////////////////
//seasonal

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

  if (!result) {
    return;
  }

  displayData("seasonal-container", result.data, "anime");
  duplicateCards("seasonal-container");
}

////////////////////////////////////////////////////////
//Trending Details

async function setTrendingAnime() {
  const result = await fetchData(`${apiUrl}/anime/trending?limit=20`);

  if (!result) return;

  displayData("trending-container", result.data, "anime");

  duplicateCards("trending-container");
}
