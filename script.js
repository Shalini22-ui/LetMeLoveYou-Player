console.log("Welcome to Spotify Live Music!");
let songIndex = 0;
let audioElement = new Audio('letmeloveyou.mp3');
let masterPlay = document.getElementById('masterPlay');
console.log(masterPlay);
let progressBar = document.getElementById('progressBar');
let songs = [ 
{songname: "Let me love you", filepath: "letmeloveyou.mp3", coverpath: "truelove.jpeg"},
{songname: "Let me love you", filepath: "letmeloveyou.mp3", coverpath: "truelove.jpeg"},
{songname: "Let me love you", filepath: "letmeloveyou.mp3", coverpath: "truelove.jpeg"},
{songname: "Let me love you", filepath: "letmeloveyou.mp3", coverpath: "truelove.jpeg"},
{songname: "Let me love you", filepath: "letmeloveyou.mp3", coverpath: "truelove.jpeg"},
{songname: "Let me love you", filepath: "letmeloveyou.mp3", coverpath: "truelove.jpeg"},
{songname: "Let me love you", filepath: "letmeloveyou.mp3", coverpath: "truelove.jpeg"},
{songname: "Let me love you", filepath: "letmeloveyou.mp3", coverpath: "truelove.jpeg"},
{songname: "Let me love you", filepath: "letmeloveyou.mp3", coverpath: "truelove.jpeg"}

]
masterPlay.addEventListener('click' ,()=>{
    console.log("clicked");
    if(audioElement.paused || audioElement.currentTime<=0){
        audioElement.play();
        iid.classList.remove('fa-circle-play');
        iid.classList.add('fa-circle-stop');
    }
else {
    audioElement.pause();
    iid.classList.remove('fa-circle-stop');
    iid.classList.add('fa-circle-play');
}
})


audioElement.addEventListener('timeupdate',()=>{
    console.log(audioElement.currentTime); 
    progress = parseInt((audioElement.currentTime/audioElement.duration)*100);
    console.log(progress);
    progressBar.value = progress;
})
progressBar.addEventListener('change',()=>{
    audioElement.currentTime = progressBar.value*audioElement.duration/100;
})
progressBar.addEventListener('click',()=>{
    audioElement.currentTime = progressBar.value*audioElement.duration/100;
})