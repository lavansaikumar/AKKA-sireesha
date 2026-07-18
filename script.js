/*=========================================
        SELECT ELEMENTS
=========================================*/

const loader = document.getElementById("loader");
const cover = document.getElementById("cover");
const bookSection = document.getElementById("bookSection");

const startBook = document.getElementById("startBook");
const finishBook = document.getElementById("finishBook");

const musicBtn = document.getElementById("musicBtn");
const bgMusic = document.getElementById("bgMusic");

const progress = document.getElementById("progress");

const pages = document.querySelectorAll(".page");
const nextBtns = document.querySelectorAll(".next");
const prevBtns = document.querySelectorAll(".prev");

/*=========================================
        CURRENT PAGE
=========================================*/

let currentPage = 0;

/*=========================================
        LOADER
=========================================*/

window.addEventListener("load", () => {

    setTimeout(() => {

        loader.style.display = "none";

        cover.style.display = "flex";

    }, 3000);

});

/*=========================================
        OPEN BOOK
=========================================*/

startBook.addEventListener("click", () => {

    cover.style.display = "none";

    bookSection.style.display = "flex";

    bgMusic.play();

});

/*=========================================
        FINISH
=========================================*/

if(finishBook){

finishBook.addEventListener("click",()=>{

alert("❤️ Thank you for reading this memory book ❤️");

location.reload();

});

}

/*=========================================
        MUSIC
=========================================*/

let playing = false;

musicBtn.addEventListener("click",()=>{

if(playing){

bgMusic.pause();

musicBtn.innerHTML="🎵";

playing=false;

}else{

bgMusic.play();

musicBtn.innerHTML="🔊";

playing=true;

}

});


/*=========================================
        SHOW PAGE
=========================================*/

function showPage(index) {

    pages.forEach((page) => {
        page.classList.remove("active");
    });

    pages[index].classList.add("active");

    progress.innerHTML = `Page ${index + 1} / ${pages.length}`;

}

/*=========================================
        NEXT BUTTON
=========================================*/

nextBtns.forEach((btn) => {

    btn.addEventListener("click", () => {

        if (currentPage < pages.length - 1) {

            currentPage++;

            showPage(currentPage);

        }

    });

});

/*=========================================
        PREVIOUS BUTTON
=========================================*/

prevBtns.forEach((btn) => {

    btn.addEventListener("click", () => {

        if (currentPage > 0) {

            currentPage--;

            showPage(currentPage);

        }

    });

});

/*=========================================
        KEYBOARD NAVIGATION
=========================================*/

document.addEventListener("keydown", (e) => {

    if (e.key === "ArrowRight") {

        if (currentPage < pages.length - 1) {

            currentPage++;

            showPage(currentPage);

        }

    }

    if (e.key === "ArrowLeft") {

        if (currentPage > 0) {

            currentPage--;

            showPage(currentPage);

        }

    }

});

/*=========================================
        INITIAL PAGE
=========================================*/

showPage(currentPage);



/*=========================================
        FLOATING HEARTS
=========================================*/

const heartsContainer = document.querySelector(".hearts");

function createHeart() {

    const heart = document.createElement("div");

    heart.classList.add("heart");

    heart.innerHTML = "❤️";

    heart.style.left = Math.random() * window.innerWidth + "px";

    heart.style.animationDuration = (Math.random() * 3 + 4) + "s";

    heart.style.fontSize = (Math.random() * 20 + 20) + "px";

    heartsContainer.appendChild(heart);

    setTimeout(() => {

        heart.remove();

    }, 7000);

}

setInterval(createHeart, 700);

/*=========================================
        FLOWER PETALS
=========================================*/

function createPetal() {

    const petal = document.createElement("div");

    petal.classList.add("petal");

    petal.innerHTML = "🌸";

    petal.style.left = Math.random() * window.innerWidth + "px";

    petal.style.animationDuration = (Math.random() * 4 + 5) + "s";

    petal.style.fontSize = (Math.random() * 12 + 18) + "px";

    document.body.appendChild(petal);

    setTimeout(() => {

        petal.remove();

    }, 9000);

}

setInterval(createPetal, 1200);

/*=========================================
        SWIPE SUPPORT
=========================================*/

let startX = 0;
let endX = 0;

document.addEventListener("touchstart", (e) => {

    startX = e.touches[0].clientX;

});

document.addEventListener("touchend", (e) => {

    endX = e.changedTouches[0].clientX;

    if (startX - endX > 70) {

        if (currentPage < pages.length - 1) {

            currentPage++;

            showPage(currentPage);

        }

    }

    if (endX - startX > 70) {

        if (currentPage > 0) {

            currentPage--;

            showPage(currentPage);

        }

    }

});

/*=========================================
        PAGE ANIMATION
=========================================*/

function animatePage() {

    pages.forEach(page => {

        page.classList.remove("fade");

        page.classList.remove("zoom");

    });

    pages[currentPage].classList.add("fade");

    pages[currentPage].classList.add("zoom");

}

setInterval(() => {

    animatePage();

}, 300);

/*=========================================
        IMAGE FLOAT EFFECT
=========================================*/

const images = document.querySelectorAll("img");

images.forEach((img) => {

    img.addEventListener("mouseenter", () => {

        img.classList.add("float");

    });

    img.addEventListener("mouseleave", () => {

        img.classList.remove("float");

    });

});


/*=========================================
        CONFETTI EFFECT
=========================================*/

function createConfetti() {

    const confetti = document.createElement("div");

    confetti.innerHTML = "🎉";

    confetti.style.position = "fixed";
    confetti.style.left = Math.random() * window.innerWidth + "px";
    confetti.style.top = "-30px";
    confetti.style.fontSize = (Math.random() * 15 + 20) + "px";
    confetti.style.zIndex = "9999";
    confetti.style.pointerEvents = "none";

    document.body.appendChild(confetti);

    let topPos = -30;

    const fall = setInterval(() => {

        topPos += 5;

        confetti.style.top = topPos + "px";

        confetti.style.transform =
            `rotate(${topPos * 3}deg)`;

        if (topPos > window.innerHeight) {

            clearInterval(fall);

            confetti.remove();

        }

    }, 20);

}

/*=========================================
        FINAL PAGE CELEBRATION
=========================================*/

function finalCelebration() {

    for(let i=0;i<80;i++){

        setTimeout(createConfetti,i*120);

    }

}

/*=========================================
        DETECT LAST PAGE
=========================================*/

function checkLastPage(){

    if(currentPage===pages.length-1){

        finalCelebration();

    }

}

/*=========================================
        AUTO GLOW EFFECT
=========================================*/

setInterval(()=>{

    document.querySelectorAll("button").forEach(btn=>{

        btn.classList.toggle("glow");

    });

},2000);

/*=========================================
        AUTO MUSIC
=========================================*/

document.body.addEventListener("click",()=>{

    if(bgMusic.paused){

        bgMusic.play().catch(()=>{});

        playing=true;

        musicBtn.innerHTML="🔊";

    }

},{once:true});

/*=========================================
        OVERRIDE SHOW PAGE
=========================================*/

const oldShowPage = showPage;

showPage = function(index){

    oldShowPage(index);

    currentPage=index;

    checkLastPage();

}

/*=========================================
        PRELOAD IMAGES
=========================================*/

window.addEventListener("load",()=>{

    document.querySelectorAll("img").forEach(img=>{

        const image=new Image();

        image.src=img.src;

    });

});

/*=========================================
        END MESSAGE
=========================================*/

console.log("❤️ Memory Book Loaded Successfully ❤️");