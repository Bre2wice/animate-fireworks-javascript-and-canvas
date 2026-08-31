// avatar-toggle.js
const image = document.getElementById("avatar");

const avatars = [
  "./assets/santa.png",
  "./assets/reindeer.png",
  "./assets/bear.png",
  "./assets/cookie.png",
];

let currentIndex = 0;

image.addEventListener("click", function () {
  currentIndex = (currentIndex + 1) % avatars.length;
  image.src = avatars[currentIndex];
});
