import {
  apiUrl,
  fetchData,
  displayData,
  duplicateCards,
  setupCardNavigation,
  setupCarouselControls,
} from "./util.js"; //import functions

document.addEventListener("DOMContentLoaded", () => {
  setTopManga();
  setTrendingManga();

  //carousel setup
  setupCardNavigation();
  setupCarouselControls();
});

async function setTopManga() {
  const result = await fetchData(`${apiUrl}/top/manga?limit=20`);
  console.log("Running animemain");
  //console.log(result);
  if (!result) return;

  displayData("top-container", result.data, "manga");

  duplicateCards("top-container");
}

async function setTrendingManga() {
  const result = await fetchData(`${apiUrl}/manga/trending?limit=20`);

  if (!result) return;

  displayData("trending-container", result.data, "manga");

  duplicateCards("trending-container");
}
