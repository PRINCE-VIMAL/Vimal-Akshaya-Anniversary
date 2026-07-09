// ==============================
// VIMAL ❤️ AKSHAYA
// Anniversary Website
// PART 1
// ==============================

// Loader

window.addEventListener("load", () => {

    setTimeout(() => {

        document.getElementById("loader").style.display = "none";

    },2500);

});

// ------------------------------
// Elements
// ------------------------------

const heartButton = document.getElementById("heartButton");
const hero = document.querySelector(".hero");
const website = document.getElementById("website");
const music = document.getElementById("bgMusic");

// ------------------------------
// Open Website
// ------------------------------

heartButton.addEventListener("click",()=>{

    hero.style.display="none";

    website.style.display="block";

    music.volume=0;

    music.play();

    fadeMusic();

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

});

// ------------------------------
// Music Fade
// ------------------------------

function fadeMusic(){

    let volume=0;

    const fade=setInterval(()=>{

        if(volume<1){

            volume+=0.05;

            music.volume=volume;

        }else{

            clearInterval(fade);

        }

    },250);

}

// ------------------------------
// Anniversary Counter
// ------------------------------

const counter=document.getElementById("countdown");

const anniversary=new Date("July 9, 2025 00:00:00");

function updateCounter(){

    const now=new Date();

    const diff=now-anniversary;

    const days=Math.floor(diff/(1000*60*60*24));

    const hours=Math.floor(diff/(1000*60*60)%24);

    const minutes=Math.floor(diff/(1000*60)%60);

    const seconds=Math.floor(diff/1000%60);

    counter.innerHTML=

    `${days} Days ❤️ <br>
     ${hours} Hours :
     ${minutes} Minutes :
     ${seconds} Seconds`;

}

setInterval(updateCounter,1000);

updateCounter();

// ------------------------------
// Scroll Reveal
// ------------------------------

const sections=document.querySelectorAll("section");

window.addEventListener("scroll",()=>{

    sections.forEach(section=>{

        const top=section.getBoundingClientRect().top;

        if(top<window.innerHeight-120){

            section.classList.add("show");

        }

    });

});

// ------------------------------
// Floating Hearts
// ------------------------------

function createHeart(){

    const heart=document.createElement("div");

    heart.className="floating-heart";

    heart.innerHTML="❤️";

    heart.style.left=Math.random()*100+"vw";

    heart.style.fontSize=(20+Math.random()*30)+"px";

    document.body.appendChild(heart);

    setTimeout(()=>{

        heart.remove();

    },8000);

}

setInterval(createHeart,800);

// ------------------------------
// Falling Petals
// ------------------------------

function createPetal(){

    const petal=document.createElement("div");

    petal.className="petal";

    petal.innerHTML="🌸";

    petal.style.left=Math.random()*100+"vw";

    petal.style.animationDuration=(6+Math.random()*6)+"s";

    document.body.appendChild(petal);

    setTimeout(()=>{

        petal.remove();

    },12000);

}

setInterval(createPetal,1000);

// ------------------------------
// Random Sparkles
// ------------------------------

for(let i=0;i<40;i++){

    const sparkle=document.createElement("div");

    sparkle.className="sparkle";

    sparkle.style.left=Math.random()*100+"vw";

    sparkle.style.top=Math.random()*100+"vh";

    sparkle.style.animationDelay=Math.random()*5+"s";

    document.body.appendChild(sparkle);

}

// ------------------------------
// Gallery Hover Effect
// ------------------------------

const images=document.querySelectorAll(".galleryGrid img");

images.forEach(img=>{

    img.addEventListener("mouseenter",()=>{

        img.style.transform="scale(1.08)";

    });

    img.addEventListener("mouseleave",()=>{

        img.style.transform="scale(1)";

    });

});

// ------------------------------
// Smooth Fade
// ------------------------------

document.querySelectorAll(".card").forEach(card=>{

    card.addEventListener("mouseenter",()=>{

        card.style.transform="translateY(-10px)";

    });

    card.addEventListener("mouseleave",()=>{

        card.style.transform="translateY(0px)";

    });

});

console.log("❤️ Happy Anniversary Vimal & Akshaya ❤️");