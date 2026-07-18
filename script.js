/* ===========================================
   AKKA MEMORY BOOK
   Part 1
=========================================== */

// Loader
const loader = document.getElementById("loader");
const cover = document.getElementById("cover");
const bookSection = document.getElementById("bookSection");

window.addEventListener("load", () => {

    setTimeout(() => {

        if(loader) loader.style.display = "none";

        if(cover) cover.style.display = "flex";

    },3000);

});

// Music

const bgMusic = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");

if(bgMusic){

    bgMusic.volume = 0.35;

}

if(musicBtn){

    musicBtn.addEventListener("click",()=>{

        if(bgMusic.paused){

            bgMusic.play();

            musicBtn.innerHTML="🎵";

        }

        else{

            bgMusic.pause();

            musicBtn.innerHTML="🔇";

        }

    });

}

// Open Book

const startBook = document.getElementById("startBook");

if(startBook){

    startBook.addEventListener("click",()=>{

        cover.style.display="none";

        bookSection.style.display="flex";

        if(bgMusic){

            bgMusic.play().catch(()=>{});

        }

    });

}

// Pages

const pages=document.querySelectorAll(".page");

let currentPage=0;

function showPage(index){

    pages.forEach(page=>{

        page.classList.remove("active");

    });

    if(pages[index]){

        pages[index].classList.add("active");

    }

    updateProgress();

}

// Progress

const progress=document.getElementById("progress");

function updateProgress(){

    if(progress){

        progress.innerHTML=`Page ${currentPage+1} / ${pages.length}`;

    }

}

// First Page

showPage(currentPage);

// Next Buttons

document.querySelectorAll(".next").forEach(button=>{

    button.addEventListener("click",()=>{

        if(currentPage<pages.length-1){

            currentPage++;

            showPage(currentPage);

        }

    });

});

// Previous Buttons

document.querySelectorAll(".prev").forEach(button=>{

    button.addEventListener("click",()=>{

        if(currentPage>0){

            currentPage--;

            showPage(currentPage);

        }

    });

});




/* ===========================================
   KEYBOARD NAVIGATION
=========================================== */

document.addEventListener("keydown",(e)=>{

    if(e.key==="ArrowRight"){

        if(currentPage<pages.length-1){

            currentPage++;

            showPage(currentPage);

        }

    }

    if(e.key==="ArrowLeft"){

        if(currentPage>0){

            currentPage--;

            showPage(currentPage);

        }

    }

});

/* ===========================================
   MOBILE SWIPE
=========================================== */

let touchStartX=0;
let touchEndX=0;

document.addEventListener("touchstart",(e)=>{

    touchStartX=e.changedTouches[0].screenX;

});

document.addEventListener("touchend",(e)=>{

    touchEndX=e.changedTouches[0].screenX;

    if(touchStartX-touchEndX>50){

        if(currentPage<pages.length-1){

            currentPage++;

            showPage(currentPage);

        }

    }

    if(touchEndX-touchStartX>50){

        if(currentPage>0){

            currentPage--;

            showPage(currentPage);

        }

    }

});

/* ===========================================
   FLOATING HEARTS
=========================================== */

const heartContainer=document.querySelector(".hearts");

function createHeart(){

    if(!heartContainer) return;

    const heart=document.createElement("div");

    heart.className="heart";

    const icons=["❤️","💕","💖","🌸"];

    heart.innerHTML=icons[Math.floor(Math.random()*icons.length)];

    heart.style.left=Math.random()*100+"vw";

    heart.style.fontSize=(18+Math.random()*18)+"px";

    heart.style.animationDuration=(5+Math.random()*5)+"s";

    heartContainer.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },10000);

}

setInterval(createHeart,700);

/* ===========================================
   FINAL BUTTON
=========================================== */

const finalBtn=document.getElementById("finalBtn");

if(finalBtn){

    finalBtn.addEventListener("click",()=>{

        alert(`❤️

చిన్ని...

ఈ చిన్న గిఫ్ట్ నీ కోసం.

నాలో నీకు ఏమి ఇష్టం?

అనే ప్రశ్నకు...

ఈ మొత్తం పుస్తకమే నా సమాధానం.

❤️ Love You Forever ❤️`);

    });

}

/* ===========================================
   AUTO PLAY MUSIC
=========================================== */

document.addEventListener("click",()=>{

    if(bgMusic && bgMusic.paused){

        bgMusic.play().catch(()=>{});

    }

},{once:true});

/* ===========================================
   PRELOAD IMAGES
=========================================== */

const images=[
"images/cover.jpg",
"images/page1.jpg",
"images/page2.jpg",
"images/page3.jpg",
"images/page4.jpg",
"images/page5.jpg",
"images/page6.jpg",
"images/page7.jpg",
"images/page8.jpg",
"images/page9.jpg",
"images/thankyou.jpg",
"images/final.jpg"
];

images.forEach(src=>{

    const img=new Image();

    img.src=src;

});

/* ===========================================
   END
=========================================== */

console.log("❤️ Akka Memory Book Loaded Successfully ❤️");
