const songs = [
  {
    title: "Midnight Drive",
    artist: "Lofi Beats",
    src: "music/music.mp3",
  },
  {
    title: "Summer Vibes",
    artist: "DJ Chill",
    src: "music/music (2).mp3",
  },
  {
    title: "Neon Lights",
    artist: "Cyber Wave",
    src: "music/music (3).mp3",
  },
  {
    title: "Pop Lights",
    artist: "Cyber Wave",
    src: "music/music (4).mp3",
  },
];

let currentIndex = 0;

const audio = document.getElementById("audio");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const playBtn = document.getElementById("playBtn");
const progress = document.getElementById("progress");
const volume = document.getElementById("volume");
const playlist = document.getElementById("playlist");

/* LOAD SONG */
function loadSong(index) {
  const song = songs[index];

  title.textContent = song.title;
  artist.textContent = song.artist;
  audio.src = song.src;

  highlightActiveSong();
}

function highlightActiveSong() {
  document.querySelectorAll(".playlist li").forEach((li, i) => {
    li.classList.toggle("active", i === currentIndex);
  });
}

/* PLAY/PAUSE */
function togglePlay() {
  if (audio.paused) {
    audio.play();
    playBtn.innerHTML = "⏸";
  } else {
    audio.pause();
    playBtn.innerHTML = "▶";
  }
}

/* NEXT */
function nextSong() {
  currentIndex++;

  if (currentIndex >= songs.length) {
    currentIndex = 0;
  }

  loadSong(currentIndex);
  audio.play();
  playBtn.innerHTML = "⏸";
}

/* PREVIOUS */
function prevSong() {
  currentIndex--;

  if (currentIndex < 0) {
    currentIndex = songs.length - 1;
  }

  loadSong(currentIndex);
  audio.play();
  playBtn.innerHTML = "⏸";
}

/* PROGRESS */
audio.addEventListener("timeupdate", () => {
  progress.value = (audio.currentTime / audio.duration) * 100;
});

progress.addEventListener("input", () => {
  audio.currentTime = (progress.value / 100) * audio.duration;
});

/* VOLUME */
volume.addEventListener("input", () => {
  audio.volume = volume.value;
});

/* AUTOPLAY */
audio.addEventListener("ended", nextSong);

/* PLAYLIST */
function createPlaylist() {
  songs.forEach((song, index) => {
    let li = document.createElement("li");
    li.textContent = `${song.title} - ${song.artist}`;

    li.onclick = () => {
      currentIndex = index;
      loadSong(currentIndex);
      audio.play();
      playBtn.innerHTML = "⏸";
    };

    playlist.appendChild(li);
  });

  highlightActiveSong();
}

createPlaylist();
loadSong(currentIndex);
