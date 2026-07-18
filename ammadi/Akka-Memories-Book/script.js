/*=====================================================
            LOADER
=====================================================*/

const loader = document.getElementById("loader");
const cover = document.getElementById("cover");
const bookSection = document.getElementById("bookSection");

window.onload = function(){

    setTimeout(function(){

        loader.style.display="none";

        cover.style.display="flex";

    },3000);

};

/*=====================================================
            OPEN BOOK
=====================================================*/

const startBook=document.getElementById("startBook");

startBook.addEventListener("click",()=>{

    cover.style.display="none";

    bookSection.style.display="flex";

    if(bgMusic){

        bgMusic.play();

    }

});

/*=====================================================
            MUSIC
=====================================================*/

const bgMusic=document.getElementById("bgMusic");

const musicBtn=document.getElementById("musicBtn");

if(bgMusic){

    bgMusic.volume=.35;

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

/*=====================================================
            PAGE SYSTEM
=====================================================*/

const pages=document.querySelectorAll(".page");

let currentPage=0;

function showPage(index){

    pages.forEach(page=>{

        page.classList.remove("active");

    });

    pages[index].classList.add("active");

}

showPage(currentPage);

/*=====================================================
            NEXT BUTTON
=====================================================*/

document.querySelectorAll(".next").forEach(btn=>{

btn.addEventListener("click",()=>{

    if(currentPage<pages.length-1){

        currentPage++;

        showPage(currentPage);

        updateProgress();

    }

});

});

/*=====================================================
            PREVIOUS BUTTON
=====================================================*/

document.querySelectorAll(".prev").forEach(btn=>{

btn.addEventListener("click",()=>{

    if(currentPage>0){

        currentPage--;

        showPage(currentPage);

        updateProgress();

    }

});

});


/*=====================================================
            PROGRESS BAR
=====================================================*/

const progress = document.getElementById("progress");

function updateProgress(){

    if(progress){

        progress.innerHTML = `Page ${currentPage+1} / ${pages.length}`;

    }

}

updateProgress();

/*=====================================================
            KEYBOARD NAVIGATION
=====================================================*/

document.addEventListener("keydown",(e)=>{

    if(e.key==="ArrowRight"){

        if(currentPage < pages.length-1){

            currentPage++;

            showPage(currentPage);

            updateProgress();

        }

    }

    if(e.key==="ArrowLeft"){

        if(currentPage > 0){

            currentPage--;

            showPage(currentPage);

            updateProgress();

        }

    }

});

/*=====================================================
            HEARTS
=====================================================*/

const heartContainer=document.querySelector(".hearts");

function createHeart(){

    if(!heartContainer) return;

    const heart=document.createElement("div");

    heart.classList.add("heart");

    const emojis=["❤️","💖","💕"];

    heart.innerHTML=emojis[Math.floor(Math.random()*emojis.length)];

    heart.style.left=Math.random()*100+"vw";

    heart.style.fontSize=(18+Math.random()*20)+"px";

    heart.style.animationDuration=(5+Math.random()*5)+"s";

    heartContainer.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },10000);

}

setInterval(createHeart,800);

/*=====================================================
            FLOWERS
=====================================================*/

function createFlower(){

    if(!heartContainer) return;

    const flower=document.createElement("div");

    flower.classList.add("flower");

    flower.innerHTML="🌸";

    flower.style.left=Math.random()*100+"vw";

    flower.style.fontSize=(20+Math.random()*20)+"px";

    flower.style.animationDuration=(7+Math.random()*5)+"s";

    heartContainer.appendChild(flower);

    setTimeout(()=>{

        flower.remove();

    },12000);

}

setInterval(createFlower,2000);

/*=====================================================
            IMAGE HOVER EFFECT
=====================================================*/

const images=document.querySelectorAll(".left-page img");

images.forEach(img=>{

    img.addEventListener("mouseenter",()=>{

        img.style.transform="scale(1.05)";

    });

    img.addEventListener("mouseleave",()=>{

        img.style.transform="scale(1)";

    });

});

/*=====================================================
            PAGE FADE
=====================================================*/

pages.forEach(page=>{

    page.style.opacity="1";

});



/*=====================================================
            QR BUTTON
=====================================================*/

const finalBtn=document.getElementById("finalBtn");

if(finalBtn){

    finalBtn.addEventListener("click",()=>{

        document.body.innerHTML=`

        <div style="

        height:100vh;

        display:flex;

        justify-content:center;

        align-items:center;

        flex-direction:column;

        background:linear-gradient(135deg,#ffe5ec,#fff);

        font-family:'Poppins',sans-serif;

        text-align:center;

        ">

        <h1 style="font-size:70px;color:#ff4d6d;">

        ❤️ Thank You Chinni ❤️

        </h1>

        <p style="

        width:70%;

        font-size:28px;

        line-height:2;

        font-family:'Noto Serif Telugu';

        ">

        ఈ చిన్న గిఫ్ట్ నీ కోసం చేశాను.

        <br><br>

        ఎప్పుడైనా ఈ పుస్తకం చూస్తే,

        నేను నిన్ను ఎంత ప్రేమగా,

        గౌరవంగా చూస్తానో గుర్తుకు రావాలి.

        <br><br>

        నువ్వు ఎప్పుడూ నవ్వుతూ ఉండాలి.

        అదే నాకు చాలా ఆనందం.

        <br><br>

        ❤️ Love You Forever, Chinni ❤️

        </p>

        </div>

        `;

    });

}
/*=====================================================
            SURPRISE BUTTON
=====================================================*/

const surprise=document.getElementById("surprise");

if(surprise){

    surprise.addEventListener("click",()=>{

        alert("❤️ Love You Chinni ❤️\n\nఈ చిన్న గిఫ్ట్ నీ కోసం.\nనువ్వు ఎప్పుడూ ఇలాగే సంతోషంగా ఉండాలి.");

    });

}

/*=====================================================
            MOBILE SWIPE
=====================================================*/

let startX=0;
let endX=0;

document.addEventListener("touchstart",(e)=>{

    startX=e.changedTouches[0].screenX;

});

document.addEventListener("touchend",(e)=>{

    endX=e.changedTouches[0].screenX;

    handleSwipe();

});

function handleSwipe(){

    if(startX-endX>50){

        if(currentPage<pages.length-1){

            currentPage++;

            showPage(currentPage);

            updateProgress();

        }

    }

    if(endX-startX>50){

        if(currentPage>0){

            currentPage--;

            showPage(currentPage);

            updateProgress();

        }

    }

}

/*=====================================================
            PAGE TRANSITION
=====================================================*/

function showPage(index){

    pages.forEach((page)=>{

        page.classList.remove("active");

    });

    pages[index].classList.add("active");

    pages[index].style.animation="pageFade .6s ease";

}

/*=====================================================
            AUTO PLAY MUSIC
=====================================================*/

document.addEventListener("click",()=>{

    if(bgMusic && bgMusic.paused){

        bgMusic.play().catch(()=>{});

    }

},{once:true});

/*=====================================================
            ESC KEY
=====================================================*/

document.addEventListener("keydown",(e)=>{

    if(e.key==="Escape"){

        if(bgMusic){

            bgMusic.pause();

        }

    }

});

/*=====================================================
            RANDOM QUOTE EFFECT
=====================================================*/

const quotes=[

"❤️ నా బెస్ట్ అక్క",

"🌸 నా గర్వకారణం",

"😊 నా చిరునవ్వు",

"💖 నా ప్రపంచం",

"✨ Love You Chinni"

];

setInterval(()=>{

    const title=document.querySelector(".cover-content h3");

    if(title){

        title.innerHTML=quotes[Math.floor(Math.random()*quotes.length)];

    }

},4000);

/*=====================================================
            PRELOAD IMAGES
=====================================================*/

const imageList=[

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
"images/thankyou.jpg"

];

imageList.forEach(src=>{

    const img=new Image();

    img.src=src;

});

/*=====================================================
            INITIALIZE
=====================================================*/

window.addEventListener("load",()=>{

    showPage(currentPage);

    updateProgress();

});

/*=====================================================
            END
=====================================================*/

console.log("❤️ Akka Memory Book Loaded Successfully ❤️");