const images = [
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=400",
  "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400",
  "https://images.unsplash.com/photo-1493246507139-91e8fad9978e?w=400",
  "https://images.unsplash.com/photo-1519125323398-675f0ddb6308?w=400",
  "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=400"
];

let currentIndex = 0;

const galleryImage = document.getElementById("galleryImage");
const nextBtn = document.getElementById("nextBtn");

nextBtn.addEventListener("click", function () {

  currentIndex++;

  // Prevent undefined image error
  if (currentIndex >= images.length) {
    currentIndex = 0;
  }

  galleryImage.src = images[currentIndex];

});