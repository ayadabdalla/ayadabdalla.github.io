// One shared player at the bottom of the page; the play buttons load an episode into it.
const bar = document.getElementById("player");
const audio = document.getElementById("audio");
const playing = document.getElementById("playing");

document.querySelectorAll("button.play").forEach((button) => {
  button.addEventListener("click", () => {
    if (!audio.src.endsWith(button.dataset.src)) audio.src = button.dataset.src;
    playing.textContent = button.dataset.title;
    bar.hidden = false;
    document.body.classList.add("has-player");
    audio.paused ? audio.play() : audio.pause();
  });
});
