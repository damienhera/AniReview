import { apiUrl, fetchData } from "./util.js";

////////////////////////////////////////////////////////
// INITIALISE DETAIL PAGE
////////////////////////////////////////////////////////

document.addEventListener("DOMContentLoaded", () => {
  // Get URL parameters
  const params = new URLSearchParams(window.location.search);

  const itemId = params.get("id");
  const type = params.get("type");

  // Validate parameters
  if (!itemId || !["anime", "manga"].includes(type)) {
    console.error("Invalid item ID or type!");
    return;
  }

  // Construct URL
  const newUrl = `${apiUrl}/${type}/${itemId}`;

  // Load details and reviews independently
  setData(newUrl);
  setReview(newUrl, type);
});

////////////////////////////////////////////////////////
// LOAD ITEM INFORMATION
////////////////////////////////////////////////////////

async function setData(url) {
  const result = await fetchData(url);

  if (!result || !result.data) return;

  const data = result.data;

  // Get elements
  const image_Id = document.getElementById("poster");
  const syn_Id = document.getElementById("syn");

  // Titles
  const title_Id = document.getElementById("title");
  const title_japan_Id = document.getElementById("title_japan");
  const english_title_Id = document.getElementById("title_english");

  // Information
  const type_Id = document.getElementById("type");
  const genre_Id = document.getElementById("genre");
  const themes_Id = document.getElementById("theme");
  const popularity_Id = document.getElementById("popularity");
  const rating_Id = document.getElementById("rating");

  ////////////////////////////////////////////////
  // TITLES

  title_Id.textContent = data.title_english || data.title || "Unknown title";

  title_japan_Id.textContent = data.title_japanese || "N/A";

  english_title_Id.textContent = data.title_english || data.title || "N/A";

  ////////////////////////////////////////////////
  // IMAGE AND SYNOPSIS

  image_Id.src = data.images?.jpg?.image_url || "../img/placeholder.png";

  syn_Id.textContent = data.synopsis || "No synopsis available.";

  ////////////////////////////////////////////////
  // GENERAL INFORMATION

  type_Id.textContent += data.type || "N/A";

  rating_Id.textContent += data.score ?? "N/A";

  popularity_Id.textContent += data.popularity ?? "N/A";

  ////////////////////////////////////////////////
  // GENRES

  const genres = data.genres || [];

  genre_Id.textContent += genres.length
    ? genres.map((item) => item.name).join(", ")
    : "N/A";

  ////////////////////////////////////////////////
  // THEMES

  const themes = data.themes || [];

  themes_Id.textContent += themes.length
    ? themes.map((item) => item.name).join(", ")
    : "N/A";
}

////////////////////////////////////////////////////////
// LOAD REVIEWS
////////////////////////////////////////////////////////

async function setReview(url, type) {
  const revUrl = `${url}/reviews?sort=most_helpful`;

  const result = await fetchData(revUrl);

  if (!result) return;

  const data = result.data || [];

  const container = document.getElementById("review-container");

  // Remove loading placeholder
  const temp = document.getElementById("temp");

  if (temp) {
    temp.remove();
  }

  ////////////////////////////////////////////////
  // CHECK FOR REVIEWS

  if (data.length === 0) {
    const noReviews = document.createElement("p");

    noReviews.classList.add("no-reviews");

    noReviews.textContent = `No reviews available for this ${type} yet.`;

    container.appendChild(noReviews);

    return;
  }

  ////////////////////////////////////////////////
  // GENERATE REVIEW CARDS

  for (const item of data) {
    createReviewCard(item, container);
  }
}

////////////////////////////////////////////////////////
// CREATE REVIEW CARD
////////////////////////////////////////////////////////

function createReviewCard(item, container) {
  ////////////////////////////////////////////////
  // RETRIEVE DATA

  const usernameTxt = item.user?.username || "Unknown user";

  const pfpUrl = item.user?.images?.jpg?.image_url || "../img/placeholder.png";

  const reviewTxt = item.review || "No review text available.";

  const revTags = item.tags || [];

  // Format date
  const datetxt = item.date || "";

  const formattedDate = datetxt
    ? datetxt.slice(0, 10).split("-").reverse().join("/")
    : "Unknown date";

  ////////////////////////////////////////////////
  // CREATE REVIEW CARD

  const card = document.createElement("div");

  card.classList.add("review-card");

  ////////////////////////////////////////////////
  // REVIEW HEADER

  const cardHeader = document.createElement("div");

  cardHeader.classList.add("review-header");

  // User container
  const userCon = document.createElement("div");

  userCon.classList.add("review-user");

  // Profile picture
  const img = document.createElement("img");

  img.classList.add("review-pfp");

  img.src = pfpUrl;

  img.alt = `${usernameTxt}'s profile picture`;

  // Username
  const username = document.createElement("h4");

  username.classList.add("review-username");

  username.textContent = usernameTxt;

  // Date
  const date = document.createElement("p");

  date.classList.add("review-date");

  date.textContent = formattedDate;

  // Assemble header
  userCon.append(img, username);

  cardHeader.append(userCon, date);

  card.appendChild(cardHeader);

  ////////////////////////////////////////////////
  // REVIEW BADGES

  const badge = document.createElement("div");

  badge.classList.add("review-badge");

  const badgeTxt = document.createElement("span");

  badgeTxt.textContent = revTags.join(", ");

  // Recommendation status
  if (revTags.includes("Not Recommended")) {
    badgeTxt.classList.add("not-recommended");
  } else if (revTags.includes("Mixed Feelings")) {
    badgeTxt.classList.add("mixed");
  }

  badge.appendChild(badgeTxt);

  card.appendChild(badge);

  ////////////////////////////////////////////////
  // REVIEW CONTENT

  const content = document.createElement("div");

  content.classList.add("review-content");

  const review = document.createElement("p");

  review.classList.add("review-text", "collapsed");

  review.textContent = reviewTxt;

  ////////////////////////////////////////////////
  // READ MORE BUTTON

  const toggle = document.createElement("button");

  toggle.classList.add("review-toggle");

  toggle.textContent = "Read More";

  toggle.addEventListener("click", () => {
    const isCollapsed = review.classList.toggle("collapsed");

    toggle.textContent = isCollapsed ? "Read More" : "Show Less";
  });

  content.append(review, toggle);

  card.appendChild(content);

  ////////////////////////////////////////////////
  // ADD CARD TO CONTAINER

  container.appendChild(card);
}
