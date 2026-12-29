const songs = [
  {
    title: "Double Take",
    artist: "Dhruv",
    src: "music/1.mp3",
    cover: "images/1.png"
  },
  {
    title: "Love Line",
    artist: "Twice",
    src: "music/2.mp3",
    cover: "images/2.png"
  },
  {
   title: "Stiehl mir die show ",
    artist: "Wincent Weiss",
    src: "music/3.mp3",
    cover: "images/3.png "
  },
  {
    title: "Honeybee",
    artist: "Olivia Rodrigo",
    src: "music/4.mp3",
    cover: "images/4.png "
  },
   {
    title: "I think they call this love",
    artist: "Elliot James Reay ",
    src: "music/5.mp3",
    cover: "images/5.png "
  },
];
const backBtn = document.getElementById("backBtn");
let current = 0;

const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const cover = document.getElementById("cover");
const list = document.getElementById("list");
const progressBar = document.getElementById("progressBar");
const playBtn = document.getElementById("playBtn");
const currentTimeEl = document.getElementById("currentTime");
const durationEl = document.getElementById("duration");
function loadSong(index) {
  const song = songs[index];

  title.textContent = song.title;
  artist.textContent = song.artist;
  cover.src = song.cover;
  audio.src = song.src;

  progressBar.style.width = "0%";

  playBtn.textContent = "▶";
  isPlaying = false;
}

/* PLAY */
function playSong() {
  audio.play();
  playBtn.textContent = "❚❚";
  isPlaying = true;
}

/* PAUSE */
function pauseSong() {
  audio.pause();
  playBtn.textContent = "▶";
  isPlaying = false;
}

/* TOGGLE */
function togglePlay() {
  if (!audio.src) loadSong(current);

  if (isPlaying) {
    pauseSong();
  } else {
    playSong();
  }
}

/* NEXT */
function nextSong() {
  current = (current + 1) % songs.length;
  loadSong(current);
  playSong();
}

/* PREV */
function prevSong() {
  current = (current - 1 + songs.length) % songs.length;
  loadSong(current);
  playSong();
}

/* PROGRESS BAR */
audio.addEventListener("timeupdate", () => {
  if (!audio.duration) return;
  const percent = (audio.currentTime / audio.duration) * 100;
  progressBar.style.width = percent + "%";
});

/* CLICK SEEK */
document.querySelector(".progress-container").addEventListener("click", (e) => {
  const width = e.currentTarget.clientWidth;
  const clickX = e.offsetX;

  audio.currentTime = (clickX / width) * audio.duration;
});
function formatTime(seconds) {
  if (isNaN(seconds)) return "0:00";

  const min = Math.floor(seconds / 60);
  const sec = Math.floor(seconds % 60);

  return `${min}:${sec < 10 ? "0" + sec : sec}`;
}
audio.addEventListener("loadedmetadata", () => {
  durationEl.textContent = formatTime(audio.duration);
});
audio.addEventListener("timeupdate", () => {
  currentTimeEl.textContent = formatTime(audio.currentTime);

  const percent = (audio.currentTime / audio.duration) * 100;
  progressBar.style.width = percent + "%";
});
currentTimeEl.textContent = "0:00";
durationEl.textContent = "0:00";
/* INIT */
loadSong(current);
renderList();

function renderList() {
  list.innerHTML = "";

  songs.forEach((song, index) => {
    const li = document.createElement("li");
    li.textContent = song.title;

    li.onclick = () => {
      current = index;
      loadSong(current);
      playSong();
    };

    list.appendChild(li);
  });
}
backBtn.addEventListener("click", () => {

    window.location.href = "../menu.html"
});