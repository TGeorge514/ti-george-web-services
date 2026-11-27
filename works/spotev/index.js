/*let theLeftImg = document.getElementById("theLeftImg");*/
let playBtn = document.querySelector(".no-bckground");
let partOneBtn = document.getElementById("partOne");

/*if(/*theLeftImg && theLeftImg.style && window.screen.width > 768){
    theLeftImg.style.width = '50vw';
    theLeftImg.style.height = '100vh';
}

if(window.screen.width <= 768){
    theLeftImg.style.width = "100vw";
    theLeftImg.style.height = '33vh';
    alert('reduced screen size');
}*/

/********** play button *******************/
playBtn.addEventListener("mousedown", () => {
    playBtn.style = "opacity: 50%";
});

playBtn.addEventListener("mouseup", () => {
    playBtn.style = "opacity: 100%";
});

/*********** part one button *****************/
partOneBtn.addEventListener("mousedown", () => {
    partOneBtn.style = "background-color: #eee";
    /*partOneBtn.style = "color: #fff";*/
});

partOneBtn.addEventListener("mouseup", () => {
    partOneBtn.style = "background-color: none";
});