class Music {
    constructor(title, singer, img, file) {
        this.title = title;
        this.singer = singer;
        this.img = img;
        this.file = file;
    }

    getTitle() {
        return this.title;
    }

    getSinger() {
        return this.singer;
    }
}

const musicList = [
    new Music("Wildborn", "Tal Barr", "1.jpg", "1.mp3"),
    new Music("Scarborough Fair", "Tal Barr", "2.jpg", "2.mp3"),
    new Music("Mothers", "Tal Barr", "3.jpg", "3.mp3"),
];
