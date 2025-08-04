const songs = [
    {
        title: "Wildflower",
        artist: "Bille Eilish",
        src: "music/song1.mp3"
    },
    {
        title: "Divane",
        artist: "Yashar",
        src: "music/song3.mp3"
    },
    {
        title: "Je veux",
        artist: "Zaz",
        src: "music/song2.mp3"
    },
];

let currentIndex = 0; 

const audio = document.getElementById("audio");
const playBtn = document.getElementById("play");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const title = document.getElementById("title");
const artist = document.getElementById("artist");
const progress = document.getElementById("progress");
const currentTimeEl = document.getElementById("current-time");
const durationEl = document.getElementById("duration");
const volume = document.getElementById("volume");
const playlist = document.getElementById("playlist");

function loadSong(index) {
    const song = songs[index];
    title.textContent = song.title;
    artist.textContent = song.artist;
    audio.src = song.src;
    highlightPlaylist();
}

function playSong() {
    audio.play();
    playBtn.textContent = "⏸️";
}

function pauseSong() {
    audio.pause();
    playBtn.textContent = "▶️";
}

function togglePlay() {
    if (audio.paused) {
        playSong();
    } else {
        pauseSong();
    }
}

function nextSong() {
    currentIndex = (currentIndex + 1) % songs.length;
    loadSong(currentIndex);
    playSong();
}

function prevSong() {
    currentIndex = (currentIndex - 1 + songs.length) % songs.length;
    loadSong(currentIndex);
    playSong();
}

function updateProgress() {
    const percent = (audio.currentTime / audio.duration) * 100;
    progress.value = percent || 0;
    currentTimeEl.textContent = formatTime(audio.currentTime);
    durationEl.textContent = formatTime(audio.duration);
    durationEl.textContent = isNaN(audio.duration) ? "0:00" : formatTime(audio.duration);
}

function setProgress() {
    audio.currentTime = (progress.value / 100) * audio.duration;
}

function setVolume() {
    audio.volume = volume.value;
}

function formatTime(sec) {
    const minutes = Math.floor(sec / 60);
    const seconds = Math.floor(sec % 60);
    return `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
}

function createPlaylist() {
    playlist.innerHTML = "";
    songs.forEach((song, index) => {
        const li = document.createElement("li");
        li.innerHTML = `${song.title} - ${song.artist}`;
        li.className = "cursor-pointer text-sm hover:bg-gray-600 px-2 py-1 rounded";
        li.addEventListener("click", () => {
            currentIndex = index;
            loadSong(index);
            playSong();
        });
        playlist.appendChild(li);
    });
}

function highlightPlaylist() {
    const items = playlist.querySelectorAll("li");
    items.forEach((li, i) => {
        li.classList.toggle("bg-gray-700", i === currentIndex);
    });
}

playBtn.addEventListener("click", togglePlay);
nextBtn.addEventListener("click", nextSong);
prevBtn.addEventListener("click", prevSong);
audio.addEventListener("timeupdate", updateProgress);
progress.addEventListener("input", setProgress);
volume.addEventListener("input", setVolume);

audio.addEventListener("ended", nextSong);

loadSong(currentIndex);
createPlaylist();
