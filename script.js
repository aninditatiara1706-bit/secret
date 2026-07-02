// =========================
// ELEMENTS
// =========================

const terminalText = document.getElementById("terminalText");
const decryptBox = document.getElementById("decryptBox");
const decryptBtn = document.getElementById("decryptBtn");

const terminalScene = document.getElementById("terminalScene");
const celebrateScene = document.getElementById("celebrateScene");
const memoryScene = document.getElementById("memoryScene");
const birthdayScene = document.getElementById("birthdayScene");

const memoryImage = document.getElementById("memoryImage");
const memoryLoading = document.getElementById("memoryLoading");
const memoryMusic = document.getElementById("memoryMusic");
const birthdayMusic = document.getElementById("birthdayMusic");
memoryMusic.load();
birthdayMusic.load();

const balloonsContainer = document.getElementById("balloons");
const confettiCanvas = document.getElementById("confettiCanvas");
const ctx = confettiCanvas.getContext("2d");

// =========================
// TERMINAL TYPE EFFECT
// =========================

const terminalLines = [

'<span class="comment">// Booting Birthday OS v2.7...</span>',
'<span class="comment">// Copyright © Friendship Foundation</span>',
'',

'<span class="keyword">$</span> <span class="function">npm install</span> <span class="variable">birthday-package</span>',
'<span class="success">✔ Resolving packages...</span>',
'<span class="success">✔ Downloading dependencies...</span>',
'<span class="success">✔ Installing modules...</span>',
'<span class="success">✔ Finished in 2.84s</span>',
'',

'<span class="keyword">$</span> <span class="function">composer install</span>',
'<span class="success">✔ Loading composer repositories</span>',
'<span class="success">✔ Installing birthday/framework</span>',
'<span class="success">✔ Generating optimized autoload files</span>',
'',

'<span class="keyword">$</span> <span class="function">git clone</span> <span class="string">friendship-memory.git</span>',
'<span class="success">Receiving objects: 100%</span>',
'<span class="success">Resolving deltas: 100%</span>',
'',

'<span class="keyword">$</span> <span class="function">Initializing Memory Engine...</span>',
'<span class="success">✔ Searching archived memories...</span>',
'<span class="success">✔ 22 memories found</span>',
'<span class="success">✔ Loading photos...</span>',
'<span class="success">✔ Loading music...</span>',
'<span class="success">✔ Verifying friendship integrity...</span>',
'<span class="success">✔ Friendship status: PERFECT</span>',
'',

'<span class="comment">// Optimizing emotional renderer...</span>',
'<span class="success">✔ Building happiness.dll</span>',
'<span class="success">✔ Loading smile.exe</span>',
'<span class="success">✔ Starting surprise service...</span>',
'<span class="success">✔ Encryption key accepted</span>',
'<span class="success">✔ Package ready</span>',
'',

'<span class="keyword">$</span> <span class="function">decrypt --memory</span>',
'<span class="success">✔ Access Granted</span>',
'<span class="success">✔ Opening hidden archive...</span>',
'<span class="success">✔ Reading emotional database...</span>',
'',
'<span class="keyword">$</span> <span class="function">Downloading birthday-package...</span>',
'',
'<span class="success">██████████████████████████ 100%</span>',
'',

'<span class="keyword">$</span> <span class="function">Extracting files...</span>',
'',
'<span class="success">██████████████████████████ 100%</span>',
'',

'<span class="keyword">$</span> <span class="function">Building project...</span>',
'',
'<span class="success">██████████████████████████ 100%</span>',
'',

'<span class="keyword">$</span> <span class="function">Optimizing memories...</span>',
'',
'<span class="success">██████████████████████████ 100%</span>',
'',

'<span class="keyword">$</span> <span class="function">Scanning emotional database...</span>',
'',
'<span class="success">██████████████████████████ 100%</span>',
'',

'<span class="keyword">$</span> <span class="function">Deleting old memories...</span>',
'',
'<span class="error">ERROR</span>',
'',
'Too many memories detected.',
'',
'Deleting...',
'',
'Failed.',
'',
'Reason:',
'They are too precious. ❤️'

];
let current = 0;

function typeTerminal(){

    if(current >= terminalLines.length){

        setTimeout(showDecryptBox,400);

        return;
    }

    terminalText.innerHTML += terminalLines[current] + "<br>";

    terminalText.scrollTop = terminalText.scrollHeight;

    current++;

    setTimeout(typeTerminal,70);

}
function showDecryptBox() {
    decryptBox.style.display = "block";
}

typeTerminal();

// =========================
// SCENE SWITCH HELPERS
// =========================

function showScene(scene) {
    document.querySelectorAll("section").forEach(s => {
        s.style.display = "none";
    });
    scene.style.display = "flex";
}

// =========================
// DECRYPT BUTTON ACTION
// =========================

decryptBtn.addEventListener("click", () => {

    terminalScene.style.display = "none";

    celebrateScene.style.display = "flex";
    celebrateScene.classList.add("fadeIn");

    setTimeout(() => {
        celebrateScene.classList.remove("fadeIn");
    },800);

    setTimeout(() => {

        celebrateScene.classList.add("fadeOut");

        setTimeout(() => {

            celebrateScene.style.display = "none";
            celebrateScene.classList.remove("fadeOut");

            startMemory();

        },800);

    },2500);

});

// =========================
// MEMORY FLASH SCENE
// =========================

const memories = [
    "assets/memory1.jpeg",
    "assets/memory2.jpeg",
    "assets/memory3.jpeg",
    "assets/memory4.jpeg",
    "assets/memory5.jpeg",
    "assets/memory6.jpeg",
    "assets/memory7.jpeg",
    "assets/memory8.jpeg",
    "assets/memory9.jpeg",
    "assets/memory10.jpeg",
    "assets/memory11.jpeg",
    "assets/memory12.jpeg",
    "assets/memory13.jpeg",
    "assets/memory14.jpeg",
    "assets/memory15.jpeg",
    "assets/memory16.jpeg",
    "assets/memory17.jpeg",
    "assets/memory18.jpeg",
    "assets/memory19.jpeg",
    "assets/memory20.jpeg",
    "assets/memory21.jpeg",
    "assets/memory22.jpeg"
]
const replayMemories = [...memories];

function shuffle(array){

    for(let i=array.length-1;i>0;i--){

        const j=Math.floor(Math.random()*(i+1));

        [array[i],array[j]]=
        [array[j],array[i]];

    }

}

shuffle(replayMemories);

function startMemory() {

    memoryScene.style.display = "flex";

   memoryMusic.currentTime = 0;
    memoryMusic.volume = 0.6;

    memoryMusic.play().catch(() => {
        console.log("Autoplay blocked");
    });

    let i = 0;

    function showNext() {


    // FLASHBACK 1
if (i < memories.length) {

    memoryImage.className = "";
    memoryImage.style.opacity = 1;

    memoryImage.src = replayMemories[i];

    const effects = [
        "rotate(-5deg)",
        "rotate(5deg)",
        "scale(1.15)",
        "translateY(-15px)",
        "translateY(15px)"
    ];

    memoryImage.style.transform =
        effects[Math.floor(Math.random() * effects.length)];

    memoryImage.classList.add("show");
    memoryImage.classList.add("fastReplay");

    i++;

    setTimeout(showNext,180);
    return;
}

    // FLASHBACK 2
if (i < memories.length * 2) {

    if(i === memories.length){
        shuffle(replayMemories);
    }

    const index = i - memories.length;

    memoryImage.className = "";
    memoryImage.style.opacity = 1;

    memoryImage.src = replayMemories[index];

    const effects = [
        "rotate(-5deg)",
        "rotate(5deg)",
        "scale(1.15)",
        "translateY(-15px)",
        "translateY(15px)"
    ];

    memoryImage.style.transform =
        effects[Math.floor(Math.random() * effects.length)];

    memoryImage.classList.add("show");
    memoryImage.classList.add("fastReplay");

    i++;

    setTimeout(showNext,180);
    return;
}

   // Replay selesai
memoryImage.style.opacity = 0;
memoryImage.style.transform = "scale(1)";
memoryLoading.style.opacity = 1;

// Matikan lagu memory
fadeOutMusic(memoryMusic,1500);

setTimeout(()=>{

    memoryLoading.style.opacity = 0;

    memoryScene.style.display = "none";

    // Nyalakan lagu birthday
    birthdayMusic.currentTime = 0;
    birthdayMusic.volume = 0.6;
    birthdayMusic.play();


    startBirthday();

},1500);
}
    showNext();

}

// =========================
// BIRTHDAY SCENE
// =========================

function startBirthday() {

    birthdayScene.style.display = "flex";

    spawnBalloons();
    startConfetti();


}

// =========================
// FADE IN MUSIC
// =========================

function fadeInMusic(audio, duration = 1000) {

    const targetVolume = 0.6;
const interval = 50;
const step = targetVolume / (duration / interval);

const fade = setInterval(() => {

    if(audio.volume < targetVolume){

        audio.volume = Math.min(audio.volume + step, targetVolume);

    }else{

        clearInterval(fade);

    }

}, interval);

}

// =========================
// FADE OUT MUSIC
// =========================

function fadeOutMusic(audio, duration = 2000) {

    const interval = 50;
    const step = audio.volume / (duration / interval);

    const fade = setInterval(() => {

        if (audio.volume > step) {

            audio.volume -= step;

        } else {

            audio.volume = 0;

            clearInterval(fade);

            audio.pause();
            audio.currentTime = 0;
            audio.volume = 0.6;

        }

    }, interval);

}

// =========================
// BALLOONS
// =========================

function spawnBalloons() {

    balloonsContainer.innerHTML = "";

    const colors = [
        {
            main: "#ff9ac7",
            light: "#ffd6ea"
        },
        {
            main: "#f3c84b",
            light: "#ffe89b"
        }
    ];
    
    for (let i = 0; i < 12; i++) {

        const color = colors[Math.floor(Math.random() * colors.length)];

        const balloon = document.createElement("div");
        balloon.classList.add("balloon");

        balloon.innerHTML = ` 
<svg width="70" height="120" viewBox="0 0 70 120">

<defs>

<radialGradient id="balloonGradient${i}" cx="30%" cy="25%">
    <stop offset="0%" stop-color="${color.light}" />
    <stop offset="100%" stop-color="${color.main}" />
</radialGradient>

</defs>

<!-- Balon -->
<ellipse
cx="35"
cy="35"
rx="22"
ry="28"
fill="url(#balloonGradient${i})"/>

<!-- Pantulan -->
<ellipse
cx="25"
cy="25"
rx="5"
ry="11"
fill="white"
opacity=".45"/>

<!-- Ikatan -->
<polygon
points="32,63 38,63 35,70"
fill="${color.main}"/>

<!-- Tali -->
<path
d="M35 70
Q32 82 38 90
Q42 98 35 108"
stroke="white"
stroke-width="1.5"
fill="none"/>

</svg>
`;

        balloon.style.left = Math.random() * 90 + "vw";
        balloon.style.animationDuration = (6 + Math.random() * 4) + "s";
        balloon.style.opacity = Math.random() * .3 + .7;

        balloonsContainer.appendChild(balloon);

    }

}

// =========================
// START CONFETTI
// =========================

let confettiStarted = false;

function startConfetti() {

    if (confettiStarted) return;

    confettiStarted = true;
    drawConfetti();

}

let confetti = [];

function resizeCanvas() {
    confettiCanvas.width = window.innerWidth;
    confettiCanvas.height = window.innerHeight;
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();

function createConfetti() {
    return {
        x: Math.random() * confettiCanvas.width,
        y: -10,
        r: Math.random() * 6 + 2,
        d: Math.random() * 5 + 2,
        color: `hsl(${Math.random() * 360}, 100%, 70%)`,
        tilt: Math.random() * 10 - 10
    };
}

for (let i = 0; i < 120; i++) {
    confetti.push(createConfetti());
}

function drawConfetti() {
    ctx.clearRect(0, 0, confettiCanvas.width, confettiCanvas.height);

    confetti.forEach((c, i) => {
        ctx.beginPath();
        ctx.fillStyle = c.color;
        ctx.fillRect(c.x, c.y, c.r, c.r);

        c.y += c.d;
        c.x += Math.sin(c.tilt);

        if (c.y > confettiCanvas.height) {
            confetti[i] = createConfetti();
        }
    });

    requestAnimationFrame(drawConfetti);
}
