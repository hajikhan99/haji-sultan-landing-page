const video = document.getElementById("bg-video");
const soundBtn = document.getElementById("soundBtn");

soundBtn.addEventListener("click", () => {
    video.muted = false;
    video.play();

    soundBtn.style.display = "none";
});alert("JavaScript is working");