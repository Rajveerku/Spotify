let play = document.getElementById('play');
let progressbar = document.getElementById('progressbar');
let audio =new Audio('Audio/1.mp3');
let currentsong = 1;
play.addEventListener('click' , ()=>{
    if(audio.paused || audio.currentTime==0){
        audio.play();
        play.classList.remove('fa-circle-play');
        play.classList.add('fa-circle-pause');
    }else{
        audio.pause();
        play.classList.remove('fa-circle-pause');
        play.classList.add('fa-circle-play');
    }
})
audio.addEventListener('timeupdate' , () =>{
    let progress = (audio.currentTime/audio.duration) * 100;
    progressbar.value = progress;
    progressbar.style.background= `Linear-gradient(to right , #0f55ab ${progress}% , #333 ${progress}%)`;
})

progressbar.addEventListener('input' , function () {
    let value = this.value;
    this.style.background= `Linear-gradient(to right , #0f55ab ${value}% , #333 ${value}%)`;
    audio.currentTime = (progressbar.value * audio.duration) / 100;
})
let playmusic = Array.from(document.getElementsByClassName('playmusic'));

makeAllplay = ()=>{
   playmusic.forEach((element) => {
       element.classList.remove('fa-circle-pause');
        element.classList.add('fa-circle-play');
   });
};
playmusic.forEach((elements) =>{
    elements.addEventListener('click',(e)=>{
        makeAllplay();
        e.target.classList.remove('fa-circle-play');
        e.target.classList.add('fa-circle-pause');
        play.classList.remove('fa-circle-play');
        play.classList.add('fa-circle-pause');
        index = parseInt(e.target.id);
        currentsong = index;
        audio.src = `Audio/${index}.mp3`;
        audio.currentTime = 0;
        audio.play();
    });
});
let allmusic = Array.from(document.getElementsByClassName('music-card'));
songs = [
    { songsName: 'Song 1', songsDes: 'This is the description for song 1', songsImage: 'toh phir aao.webp', songsPath: 'Audio/1.mp3' },
    { songsName: 'Song 2', songsDes: 'This is the description for song 2', songsImage: 'anurudh.webp', songsPath: 'Audio/2.mp3' },
    { songsName: 'Song 3', songsDes: 'This is the description for song 3', songsImage: 'shaky.webp', songsPath: 'Audio/3.mp3' },
    { songsName: 'Song 4', songsDes: 'This is the description for song 4', songsImage: 'tu-song.webp', songsPath: 'Audio/4.mp3' },
    { songsName: 'Song 5', songsDes: 'This is the description for song 5', songsImage: 'mann ki lagan.webp', songsPath: 'Audio/5.mp3' },
    
]
order = [...songs];

allmusic.forEach((element,i) => {
   element.getElementsByTagName('img')[0].src = songs[i].songsImage;
   element.getElementsByClassName('image-tital')[0].innerHTML = songs[i].songsName;
   element.getElementsByClassName('image-description')[0].innerText = songs[i].songsDes;
})
let shuffle = document.getElementById('shuffle');
let repeat = document.getElementById('repeat');
let nowbar = document.querySelector('now-bar');

let songonrepeat = false;
let songonshuffle = false;

function shufflesong (originalOrder) {
    order = [...originalOrder];
    for(i = order.length - 1; i > 0; i--){
        let j = Math.floor((Math.random) * (i + 1));
        [order[i], order[j]] = [order[j], order[i]];
    }
    return order;
}

shuffle.addEventListener('click', () => {
    if(!songonshuffle) {
        songonshuffle = true;
        songonrepeat = false;
        shuffle.classList.add('active');
        repeat.classList.remove('active');

        order = shufflesong(songs);
    } else {
        songonshuffle = false;
        shuffle.classList.remove('active');

        order = songs;
    }
});

repeat.addEventListener('click', () => {
    if(!songonrepeat) {
        songonrepeat = true;
        songonshuffle = false;
        repeat.classList.add('active');
        shuffle.classList.remove('active');
    } else {
        songonrepeat = false;
        repeat.classList.remove('active');
    }
})

playnextsong = () => {
    if(!songonrepeat){
        let nextsong = (currentsong + 1) % playmusic.length;
        currentsong = nextsong == 0 ? 18 : nextsong;
    
        audio.src = order[currentsong-1].songsPath;
        audio.currentTime = 0;
        audio.play();
        updatenowbar();
    } else {
        audio.src = order[currentSong-1].songsPath;
        audio.currentTime = 0;
        audio.play();
        updatenowbar();
    }
}



playprevsong = () =>{
   let prevsong = (currentsong - 1);
   currentsong = prevsong == 0 ?18 : prevsong;
   audio.src = `Audio/${currentsong}.mp3`;
   audio.currentTime = 0;
   audio.play();
   updatenowbar();
}

function updatenowbar () {
    nowbar.getElementsByTagName('img')[0].src = order[currentsong-1].songsImage;
    nowbar.getElementsByClassName('image-tital-info')[0].innerText = order[currentsong-1].songsName;
    nowbar.getElementsByClassName('image-des-info')[0].innerText = order[currentsong-1].songsDes;
}

foward =document.getElementById('forward');
backward = document.getElementById('backward');

forward.addEventListener('click' , () =>{
    playnextsong();
});
audio.addEventListener('ended' , () =>{
    playnextsong();
})
backward.addEventListener('click' , () =>{
    playprevsong();
})