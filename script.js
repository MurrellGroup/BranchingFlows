document.querySelectorAll("video").forEach((video) => {
  video.addEventListener("click", () => {
    video.currentTime = 0;
    video.play();
  });
});
