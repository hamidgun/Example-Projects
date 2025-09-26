const container = document.querySelector(".container");
const image = document.querySelector("#music-image");
const title = document.querySelector("#music-details .title");
const singer = document.querySelector("#music-details .singer");
const prev = document.querySelector("#controls #prev");
const play = document.querySelector("#controls #play");
const stop = document.querySelector("#controls #stop");
const next = document.querySelector("#controls #next");
const duration = document.querySelector("#duration");
const currentTime = document.querySelector("#current-time");
const progressBar = document.querySelector("#progress-bar");
const volume = document.querySelector("#volume");
const volumeBar = document.querySelector("#volume-bar");
const dropdownBtn = document.querySelector(".dropdown-btn");
const musics = document.querySelector("#musics");



const player = new MusicPlayer(musicList); // MusicPlayer is defined in musicplayer.js


window.addEventListener("load", () => {
    let music = player.getMusic(); // We defined the function "getMusic()"" in musicplayer.js
    displayMusic(music);
    displayMusicList(player.musicList); // We defined this function below.
    isPlayingNow();
});

const displayMusic = (music) => {
    title.innerText = music.getTitle();
    singer.innerText = music.singer;
    image.src = "img/" + music.img;
    audio.src = "mp3/" + music.file;
};

// controls

play.addEventListener("click", () => {
    const isMusicPlay = container.classList.contains("playing");
    isMusicPlay ? pauseMusic() : playMusic();
});

const playMusic = () => {
    container.classList.add("playing");
    play.firstElementChild.classList.remove("fa-play");
    play.firstElementChild.classList.add("fa-pause");
    audio.play();
};

const pauseMusic = () => {
    container.classList.remove("playing");
    play.firstElementChild.classList.remove("fa-pause");
    play.firstElementChild.classList.add("fa-play");
    audio.pause();
};

stop.addEventListener("click", () => {
    container.classList.remove("playing");
    play.firstElementChild.classList.remove("fa-pause");
    play.firstElementChild.classList.add("fa-play");
    audio.load();
    audio.currentTime = 0;
});

next.addEventListener("click", () => {
    nextMusic();
});

const nextMusic = () => {
    player.next();
    let music = player.getMusic();
    displayMusic(music);
    playMusic();
    isPlayingNow();
};

prev.addEventListener("click", () => {
    prevMusic();
});

const prevMusic = () => {
    player.prev();
    let music = player.getMusic();
    displayMusic(music);
    playMusic();
    isPlayingNow();
};

// progress-bar

progressBar.addEventListener("input", () => {
    currentTime.textContent = calculatedTime(progressBar.value);
    audio.currentTime = progressBar.value;
});

const calculatedTime = (totalSeconds) => {
    const minute = Math.floor(totalSeconds / 60);
    const seconds = Math.floor(totalSeconds % 60);
    const updatedSeconds = seconds < 10 ? `0${seconds}` : `${seconds}`;
    const result = `${minute}:${updatedSeconds}`;
    return result; 
};

audio.addEventListener("loadedmetadata", () => {
    duration.textContent = calculatedTime(audio.duration);
    progressBar.max = Math.floor(audio.duration);
});

const updateProgress = () => {
    progressBar.value = Math.floor(audio.currentTime);
    currentTime.textContent = calculatedTime(progressBar.value);
} 

audio.addEventListener("timeupdate", updateProgress);

audio.addEventListener("ended", () => {
    nextMusic();
});



// volume

volumeBar.addEventListener("input", (e) => {
    audio.volume = e.currentTarget.value / 100; // audio.volume value scale is 0-1.
    if(audio.volume === 0) {
        volume.classList.remove("fa-volume-high");
        volume.classList.add("fa-volume-mute");
        audio.muted = true;
    } else {
        volume.classList.remove("fa-volume-mute");
        volume.classList.add("fa-volume-high");
        audio.muted = false;
    }
});

volume.addEventListener("click", () => {
    if(volume.classList.contains("fa-volume-high")) {
        volume.classList.remove("fa-volume-high");
        volume.classList.add("fa-volume-mute");
        volumeBar.value = 0;
        audio.muted = true;
    }
    else {
        volume.classList.remove("fa-volume-mute");
        volume.classList.add("fa-volume-high");
        volumeBar.value = 50;
        audio.muted = false;
    }

});

// footer controls

dropdownBtn.addEventListener("click", () => {
    musics.style.display = (musics.style.display === "block") ? "none" : "block";
});


const displayMusicList = (list) => {
    for(let i = 0; i < list.length; i++) {
        let divMusic = `
        <div li-index='${i}' onclick="selectedMusic(this)" class="music-info">
            <span>${list[i].getSinger()} - ${list[i].getTitle()}</span>
            <span id="music-${i}" class="music-info-duration"></span>
            <audio class="music-${i}" src="mp3/${list[i].file}"></audio>
        </div>    
        `;

        musics.insertAdjacentHTML("beforeend", divMusic);

        let spanAudioDuration = musics.querySelector(`#music-${i}`);
        let spanAudioTag = musics.querySelector(`.music-${i}`);

        spanAudioTag.addEventListener("loadeddata", () => {
            spanAudioDuration.innerText = calculatedTime(spanAudioTag.duration);
        });  
    };
};

const selectedMusic = (li) => {
    player.index = li.getAttribute("li-index");
    displayMusic(player.getMusic());
    playMusic();
    isPlayingNow();
};

const isPlayingNow = () => {
    for(item of musics.querySelectorAll(".music-info")) {
        if(item.classList.contains("playing")) {
            item.classList.remove("playing");
        }

        if(item.getAttribute("li-index") == player.index) {
            item.classList.add("playing");
        }
    }
};

