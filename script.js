// ==============================
// ELEMENTS
// ==============================

const envelope = document.getElementById("envelope");
const typewriter = document.getElementById("typewriter");
const ending = document.getElementById("ending");
const finalQuote = document.getElementById("finalQuote");

const musicBtn = document.getElementById("musicBtn");
const forgiveBtn = document.getElementById("forgiveBtn");
const bgMusic = document.getElementById("bgMusic");

// ==============================
// LETTER
// ==============================

const message = `Mujhe apni ghalti ka ehsaas hai.

Maafi isliye nahi maang raha ke sab pehle jaisa ho jaaye,
balki isliye ke tum is baat ki haqdaar ho.

Naraz rehne ka poora haq hai tumhe,
magar itni saza na do
ke tumhari khamoshi meri har saans par bhaari ho jaaye.

Agar meri ek ghalti ne tumhe dukh diya hai,
to yaqeen mano usse kahin zyada takleef mujhe
is baat ki hai ke us dukh ki wajah main bana.

Agar ho sake to bas ek mauka de do...

Baaqi yaqeen dilana meri zimmedari hai. ❤️`;

let i = 0;
let started = false;

// ==============================
// TYPEWRITER
// ==============================

function typeWriter(){

if(i < message.length){

typewriter.innerHTML += message.charAt(i);

i++;

setTimeout(typeWriter,40);

}else{

ending.innerHTML = `
❤️ Me Apni Galti Per Sharminda Hu ❤️
<br><br>

Mujhe Sudharne Ka Ek Mauka Dedo Please.

<br><br>

Agar tumhe waqt chahiye,

main uski bhi izzat karunga.

Bas itna chahta hoon ki tum ye jaan lo

ki meri maafi sirf lafzon ki nahi,

dil se hai. ❤️
`;

setTimeout(showQuote,2500);

}

}

// ==============================
// FINAL QUOTE
// ==============================

function showQuote(){

const quote = `

🌹

Kabhi Kabhi Ek Ghalti Mohabbat Se Badi Lagti Hai...

Magar Sacchi Mohabbat Ghalti Se Bhi Badi Hoti Hai.

💖 I Will Wait... 💖

`;

let j = 0;

function typing(){

if(j < quote.length){

finalQuote.innerHTML += quote.charAt(j);

j++;

setTimeout(typing,45);

}

}

typing();

}

// ==============================
// OPEN ENVELOPE
// ==============================

envelope.addEventListener("click",()=>{

envelope.classList.add("open");

if(!started){

started=true;

setTimeout(typeWriter,1200);

}

});// ==============================
// FLOATING HEARTS
// ==============================

const hearts = document.getElementById("hearts");

function createHeart(){

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML="❤️";

heart.style.left=Math.random()*100+"vw";

heart.style.fontSize=(18+Math.random()*18)+"px";

heart.style.animationDuration=(5+Math.random()*5)+"s";

hearts.appendChild(heart);

setTimeout(()=>{

heart.remove();

},10000);

}

setInterval(createHeart,500);


// ==============================
// ROSE PETALS
// ==============================

function createPetal(){

const petal=document.createElement("div");

petal.className="petal";

petal.innerHTML="🌹";

petal.style.left=Math.random()*window.innerWidth+"px";

petal.style.fontSize=(18+Math.random()*15)+"px";

petal.style.animationDuration=(6+Math.random()*5)+"s";

document.body.appendChild(petal);

setTimeout(()=>{

petal.remove();

},12000);

}

setInterval(createPetal,900);


// ==============================
// SPARKLES
// ==============================

function createSparkle(){

const sparkle=document.createElement("div");

sparkle.className="sparkle";

sparkle.style.left=Math.random()*window.innerWidth+"px";

sparkle.style.top=Math.random()*window.innerHeight+"px";

document.body.appendChild(sparkle);

setTimeout(()=>{

sparkle.remove();

},2000);

}

setInterval(createSparkle,300);


// ==============================
// MUSIC
// ==============================

musicBtn.addEventListener("click",()=>{

if(bgMusic){

if(bgMusic.paused){

bgMusic.play();

musicBtn.innerHTML="⏸ Pause Music";

}else{

bgMusic.pause();

musicBtn.innerHTML="🎵 Play Music";

}

}

});


// ==============================
// FORGIVE BUTTON
// ==============================

forgiveBtn.addEventListener("click",()=>{

alert("❤️ Thank You For Reading My Letter ❤️");

});


// ==============================
// PAGE LOAD
// ==============================

window.onload=()=>{

document.body.classList.add("fadeIn");

};