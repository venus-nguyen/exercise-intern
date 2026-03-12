
const tiki_banners = [
  "image/serum.jpg",
  "image/cream.jpg",
  "image/shampoo.jpg"
];

let index = 0;
const bannerImg = document.getElementById("banner");
bannerImg.src = tiki_banners[index];

setInterval(() => {
  index++;

  if (index >= tiki_banners.length) {
    index = 0;
  }

  bannerImg.src = tiki_banners[index];
}, 4000);