// =========================================================
// TINY CAT CAFÉ :3
// FINAL ANOMALY + PIXEL GLITTER EDITION
// =========================================================


// =========================================================
// PRODUCTS
// =========================================================

const products = [

    // COFFEE

    {
        id: "espresso",
        name: "Espresso",
        category: "coffee",
        type: "hot",
        color: "#76503b",
        prep: 650
    },

    {
        id: "americano",
        name: "Americano",
        category: "coffee",
        type: "hot",
        color: "#77533f",
        prep: 700
    },

    {
        id: "cappuccino",
        name: "Cappuccino",
        category: "coffee",
        type: "hot",
        color: "#d8bea0",
        prep: 850
    },

    {
        id: "latte",
        name: "Latte",
        category: "coffee",
        type: "hot",
        color: "#d5b58e",
        prep: 850
    },

    {
        id: "vanillaLatte",
        name: "Vanilla Latte",
        category: "coffee",
        type: "hot",
        color: "#dfc49b",
        prep: 900
    },

    {
        id: "caramelLatte",
        name: "Caramel Latte",
        category: "coffee",
        type: "hot",
        color: "#c99865",
        prep: 900
    },

    {
        id: "mocha",
        name: "Mocha",
        category: "coffee",
        type: "hot",
        color: "#895d47",
        prep: 900
    },

    {
        id: "whiteMocha",
        name: "White Mocha",
        category: "coffee",
        type: "hot",
        color: "#dfcbb0",
        prep: 950
    },

    {
        id: "icedLatte",
        name: "Iced Latte",
        category: "coffee",
        type: "iced",
        color: "#cfa982",
        prep: 800
    },

    {
        id: "icedCaramel",
        name: "Iced Caramel Latte",
        category: "coffee",
        type: "iced",
        color: "#b58259",
        prep: 850
    },

    {
        id: "hazelnutLatte",
        name: "Hazelnut Latte",
        category: "coffee",
        type: "hot",
        color: "#b48a67",
        prep: 900
    },

    {
        id: "flatWhite",
        name: "Flat White",
        category: "coffee",
        type: "hot",
        color: "#d1b895",
        prep: 850
    },


    // TEA

    {
        id: "greenTea",
        name: "Green Tea",
        category: "tea",
        type: "hot",
        color: "#9eb777",
        prep: 650
    },

    {
        id: "blackTea",
        name: "Black Tea",
        category: "tea",
        type: "hot",
        color: "#9d7655",
        prep: 650
    },

    {
        id: "matcha",
        name: "Matcha Latte",
        category: "tea",
        type: "hot",
        color: "#91aa70",
        prep: 850
    },

    {
        id: "chai",
        name: "Chai Latte",
        category: "tea",
        type: "hot",
        color: "#b98a60",
        prep: 800
    },

    {
        id: "peachTea",
        name: "Peach Tea",
        category: "tea",
        type: "hot",
        color: "#e2a476",
        prep: 700
    },

    {
        id: "strawberryTea",
        name: "Strawberry Tea",
        category: "tea",
        type: "hot",
        color: "#d68183",
        prep: 700
    },

    {
        id: "lemonTea",
        name: "Lemon Tea",
        category: "tea",
        type: "hot",
        color: "#ddca74",
        prep: 700
    },

    {
        id: "mintTea",
        name: "Mint Tea",
        category: "tea",
        type: "hot",
        color: "#83b487",
        prep: 700
    },

    {
        id: "icedMatcha",
        name: "Iced Matcha",
        category: "tea",
        type: "iced",
        color: "#8aaa6f",
        prep: 800
    },

    {
        id: "icedPeach",
        name: "Iced Peach Tea",
        category: "tea",
        type: "iced",
        color: "#dc9e6e",
        prep: 750
    },


    // TREATS

    {
        id: "cookie",
        name: "Chocolate Cookie",
        category: "dessert",
        type: "cookie",
        prep: 350
    },

    {
        id: "croissant",
        name: "Butter Croissant",
        category: "dessert",
        type: "croissant",
        prep: 400
    },

    {
        id: "chocoCroissant",
        name: "Chocolate Croissant",
        category: "dessert",
        type: "croissant",
        prep: 450
    },

    {
        id: "strawberryCake",
        name: "Strawberry Cake",
        category: "dessert",
        type: "cake",
        color: "#df959c",
        fill: "#ffefd1",
        topping: "#bd5360",
        prep: 400
    },

    {
        id: "chocolateCake",
        name: "Chocolate Cake",
        category: "dessert",
        type: "cake",
        color: "#80503e",
        fill: "#c89a7c",
        topping: "#56362c",
        prep: 400
    },

    {
        id: "cheesecake",
        name: "Cheesecake",
        category: "dessert",
        type: "cake",
        color: "#dfcb99",
        fill: "#fff0c5",
        topping: "#bd8064",
        prep: 400
    },

    {
        id: "blueberryMuffin",
        name: "Blueberry Muffin",
        category: "dessert",
        type: "muffin",
        color: "#786d9b",
        prep: 350
    },

    {
        id: "vanillaMuffin",
        name: "Vanilla Muffin",
        category: "dessert",
        type: "muffin",
        color: "#dbb87f",
        prep: 350
    },

    {
        id: "strawberryDonut",
        name: "Strawberry Donut",
        category: "dessert",
        type: "donut",
        color: "#d98292",
        prep: 350
    },

    {
        id: "chocolateDonut",
        name: "Chocolate Donut",
        category: "dessert",
        type: "donut",
        color: "#7c4f3e",
        prep: 350
    }

];


// =========================================================
// NORMAL CATS
// =========================================================

const cats = [

    {
        name: "Mochi",
        style: "cat-orange",
        color: "#d58a4d"
    },

    {
        name: "Luna",
        style: "cat-black",
        color: "#4b494d"
    },

    {
        name: "Snow",
        style: "cat-white",
        color: "#eee7d9"
    },

    {
        name: "Misty",
        style: "cat-grey",
        color: "#979b9c"
    },

    {
        name: "Biscuit",
        style: "cat-cream",
        color: "#dfc38e"
    },

    {
        name: "Maple",
        style: "cat-brown",
        color: "#9c694c"
    },

    {
        name: "Patches",
        style: "cat-calico",
        color: "#ead9bb"
    },

    {
        name: "Blue",
        style: "cat-blue",
        color: "#8b9da8"
    },

    {
        name: "Pumpkin",
        style: "cat-orange",
        color: "#d58a4d"
    },

    {
        name: "Nori",
        style: "cat-black",
        color: "#4b494d"
    },

    {
        name: "Pudding",
        style: "cat-cream",
        color: "#dfc38e"
    },

    {
        name: "Cocoa",
        style: "cat-brown",
        color: "#9c694c"
    }

];


// =========================================================
// ANOMALIES
// Each anomaly has its own glitter palette.
// =========================================================

const anomalyTypes = [

    {
        id: "fourEyes",

        className:
            "anomaly-four-eyes",

        glitter: [
            "#f1d38a",
            "#fff1bf",
            "#d6aa56",
            "#fff7df"
        ]
    },

    {
        id: "void",

        className:
            "anomaly-void",

        glitter: [
            "#76538f",
            "#a66bd0",
            "#d18cff",
            "#4b365d"
        ]
    },

    {
        id: "redEyes",

        className:
            "anomaly-red-eyes",

        glitter: [
            "#a92030",
            "#df3747",
            "#ff6572",
            "#7c1520"
        ]
    },

    {
        id: "long",

        className:
            "anomaly-long",

        glitter: [
            "#77a88c",
            "#a7d0ad",
            "#5b8b75",
            "#d1ecd3"
        ]
    },

    {
        id: "glitch",

        className:
            "anomaly-glitch",

        glitter: [
            "#56d8e4",
            "#db59d4",
            "#8c6cff",
            "#62f2bc"
        ]
    }

];


// =========================================================
// UPGRADES
// =========================================================

const upgrades = [

    {
        id: "espressoMachine",
        category: "equipment",
        name: "Better Espresso Machine",
        description:
            "Adds 2 seconds to every order timer per level.",
        basePrice: 120,
        maxLevel: 5,
        color: "#6c837d"
    },

    {
        id: "fasterPreparation",
        category: "equipment",
        name: "Faster Preparation",
        description:
            "Reduces preparation time by 12% per level.",
        basePrice: 170,
        maxLevel: 5,
        color: "#769eb0"
    },

    {
        id: "tipJar",
        category: "equipment",
        name: "Tip Jar",
        description:
            "Adds 10% more coins per successful order.",
        basePrice: 150,
        maxLevel: 5,
        color: "#d4ac58"
    },

    {
        id: "comboBonus",
        category: "equipment",
        name: "Efficient Workflow",
        description:
            "Makes high order combos more profitable.",
        basePrice: 220,
        maxLevel: 5,
        color: "#bd7f74"
    },


    {
        id: "plants",
        category: "decor",
        name: "Indoor Plants",
        description:
            "Adds large plants to the café.",
        basePrice: 250,
        maxLevel: 1,
        color: "#739866"
    },

    {
        id: "fairyLights",
        category: "decor",
        name: "Fairy Lights",
        description:
            "Adds cozy lights to the café.",
        basePrice: 350,
        maxLevel: 1,
        color: "#e4b95d"
    },

    {
        id: "premiumCounter",
        category: "decor",
        name: "Premium Counter",
        description:
            "Changes the counter and gives +10% order income.",
        basePrice: 500,
        maxLevel: 1,
        color: "#725d49"
    },

    {
        id: "extraTables",
        category: "decor",
        name: "Extra Tables",
        description:
            "Adds a table and +8 coins per successful order.",
        basePrice: 600,
        maxLevel: 1,
        color: "#aa7653"
    },


    {
        id: "premiumMenu",
        category: "expansion",
        name: "Premium Menu",
        description:
            "Adds 15% more income to every completed order.",
        basePrice: 750,
        maxLevel: 1,
        color: "#c0886b"
    },

    {
        id: "waitingArea",
        category: "expansion",
        name: "Waiting Area",
        description:
            "Shows one extra cat in the waiting queue per level.",
        basePrice: 850,
        maxLevel: 2,
        color: "#9f7c60"
    },

    {
        id: "advertising",
        category: "expansion",
        name: "Local Advertising",
        description:
            "Adds 15% income per level.",
        basePrice: 1200,
        maxLevel: 3,
        color: "#d08687"
    },

    {
        id: "anomalyScanner",
        category: "expansion",
        name: "Anomaly Scanner",
        description:
            "Makes anomalous cats flicker slightly more visibly.",
        basePrice: 1400,
        maxLevel: 1,
        color: "#755d88"
    }

];


// =========================================================
// GAME STATE
// =========================================================

let game = {

    coins: 100,

    level: 1,

    xp: 0,

    day: 1,

    hearts: 3,

    combo: 0,

    bestCombo: 0,

    category: "coffee",

    shopCategory: "equipment",

    currentCat: null,

    currentAnomaly: null,

    isAnomaly: false,

    queue: [],

    tray: [],

    order: [],

    preparing: false,

    customerChanging: false,

    shiftPaused: false,

    timer: null,

    maxTime: 25,

    timeLeft: 25,

    shiftGoal: 8,

    shiftResolved: 0,

    shiftPerfect: 0,

    shiftAnomalies: 0,

    shiftCoinsEarned: 0,

    dayStartCoins: 100,

    upgrades: {}

};


// =========================================================
// ELEMENTS
// =========================================================

const coinsElement =
    document.getElementById("coins");

const levelElement =
    document.getElementById("level");

const comboElement =
    document.getElementById("combo");

const heartsElement =
    document.getElementById("hearts");

const xpText =
    document.getElementById("xpText");

const xpFill =
    document.getElementById("xpFill");

const dayNumber =
    document.getElementById("dayNumber");

const shiftProgress =
    document.getElementById("shiftProgress");

const shiftGoalElement =
    document.getElementById("shiftGoal");

const anomalyRiskElement =
    document.getElementById("anomalyRisk");

const pixelCat =
    document.getElementById("pixelCat");

const customer =
    document.getElementById("customer");

const catName =
    document.getElementById("catName");

const queueContainer =
    document.getElementById("queueContainer");

const orderText =
    document.getElementById("orderText");

const difficulty =
    document.getElementById("difficulty");

const timerText =
    document.getElementById("timerText");

const timerFill =
    document.getElementById("timerFill");

const menuButtons =
    document.getElementById("menuButtons");

const trayItems =
    document.getElementById("trayItems");

const trayCount =
    document.getElementById("trayCount");

const coffeeMachine =
    document.getElementById("coffeeMachine");

const preparationText =
    document.getElementById("preparationText");

const prepFill =
    document.getElementById("prepFill");

const message =
    document.getElementById("message");

const serveButton =
    document.getElementById("serveButton");

const anomalyButton =
    document.getElementById("anomalyButton");

const cafeScene =
    document.getElementById("cafeScene");

const timeOfDay =
    document.getElementById("timeOfDay");

const upgradeContainer =
    document.getElementById("upgradeContainer");

const shopCoins =
    document.getElementById("shopCoins");

const pixelGlitterLayer =
    document.getElementById(
        "pixelGlitterLayer"
    );


// =========================================================
// PIXEL GLITTER
// =========================================================

function randomBetween(
    minimum,
    maximum
) {

    return (
        Math.random() *
        (
            maximum -
            minimum
        )
        +
        minimum
    );

}


// ---------------------------------------------------------
// MAIN GLITTER EXPLOSION
// ---------------------------------------------------------

function explodePixelGlitter(
    colors
) {

    if (
        !Array.isArray(colors) ||
        colors.length === 0
    ) {

        colors = [
            "#ffffff",
            "#f4d77c",
            "#e8a6ff"
        ];

    }


    const particleCount =
        window.innerWidth < 600
            ? 65
            : 115;


    // Explosion starts around the centre
    // of the screen / café.

    const originX =
        window.innerWidth * .5;


    const originY =
        window.innerHeight * .48;


    for (
        let index = 0;
        index < particleCount;
        index++
    ) {

        const particle =
            document.createElement(
                "span"
            );


        particle.className =
            "pixel-glitter";


        // Different pixel shapes.

        const shapeRoll =
            Math.random();


        if (
            shapeRoll < .25
        ) {

            particle.classList.add(
                "diamond"
            );

        }


        else if (
            shapeRoll < .45
        ) {

            particle.classList.add(
                "light"
            );

        }


        else if (
            shapeRoll < .6
        ) {

            particle.classList.add(
                "dark"
            );

        }


        const color =
            colors[
                Math.floor(
                    Math.random() *
                    colors.length
                )
            ];


        const sizeOptions =
            [
                5,
                6,
                7,
                8,
                10,
                12
            ];


        const size =
            sizeOptions[
                Math.floor(
                    Math.random() *
                    sizeOptions.length
                )
            ];


        const angle =
            Math.random() *
            Math.PI *
            2;


        const distance =

            randomBetween(
                180,
                Math.max(
                    window.innerWidth,
                    window.innerHeight
                ) * .72
            );


        const moveX =
            Math.cos(angle) *
            distance;


        // Adds gravity so particles
        // fall slightly downward.

        const moveY =

            Math.sin(angle) *
            distance

            +

            randomBetween(
                60,
                220
            );


        const startX =

            originX

            +

            randomBetween(
                -45,
                45
            );


        const startY =

            originY

            +

            randomBetween(
                -40,
                40
            );


        const duration =

            randomBetween(
                900,
                1700
            );


        particle.style.setProperty(
            "--glitter-color",
            color
        );


        particle.style.setProperty(
            "--glitter-glow",
            color
        );


        particle.style.setProperty(
            "--size",
            `${size}px`
        );


        particle.style.setProperty(
            "--start-x",
            `${startX}px`
        );


        particle.style.setProperty(
            "--start-y",
            `${startY}px`
        );


        particle.style.setProperty(
            "--move-x",
            `${moveX}px`
        );


        particle.style.setProperty(
            "--move-y",
            `${moveY}px`
        );


        particle.style.setProperty(
            "--duration",
            `${duration}ms`
        );


        pixelGlitterLayer.appendChild(
            particle
        );


        setTimeout(
            () => {

                particle.remove();

            },
            duration + 200
        );

    }


    // Second smaller wave for extra punch.

    setTimeout(
        () => {

            createSecondGlitterWave(
                colors,
                originX,
                originY
            );

        },
        130
    );

}


// ---------------------------------------------------------
// SECOND WAVE
// ---------------------------------------------------------

function createSecondGlitterWave(
    colors,
    originX,
    originY
) {

    const amount =
        window.innerWidth < 600
            ? 22
            : 38;


    for (
        let index = 0;
        index < amount;
        index++
    ) {

        const particle =
            document.createElement(
                "span"
            );


        particle.className =
            "pixel-glitter light";


        const color =
            colors[
                Math.floor(
                    Math.random() *
                    colors.length
                )
            ];


        const angle =
            Math.random() *
            Math.PI *
            2;


        const distance =
            randomBetween(
                100,
                350
            );


        const moveX =
            Math.cos(angle) *
            distance;


        const moveY =

            Math.sin(angle) *
            distance

            +

            90;


        const duration =
            randomBetween(
                650,
                1050
            );


        particle.style.setProperty(
            "--glitter-color",
            color
        );


        particle.style.setProperty(
            "--glitter-glow",
            color
        );


        particle.style.setProperty(
            "--size",
            `${randomBetween(4,8)}px`
        );


        particle.style.setProperty(
            "--start-x",
            `${originX}px`
        );


        particle.style.setProperty(
            "--start-y",
            `${originY}px`
        );


        particle.style.setProperty(
            "--move-x",
            `${moveX}px`
        );


        particle.style.setProperty(
            "--move-y",
            `${moveY}px`
        );


        particle.style.setProperty(
            "--duration",
            `${duration}ms`
        );


        pixelGlitterLayer.appendChild(
            particle
        );


        setTimeout(
            () => {

                particle.remove();

            },
            duration + 150
        );

    }

}


// =========================================================
// AUDIO
// =========================================================

let audioContext = null;

let musicEnabled = false;

let musicInterval = null;

let musicStep = 0;


function getAudioContext() {

    if (!audioContext) {

        audioContext =
            new (
                window.AudioContext ||
                window.webkitAudioContext
            )();

    }


    if (
        audioContext.state ===
        "suspended"
    ) {

        audioContext.resume();

    }


    return audioContext;

}


function playTone(
    frequency,
    duration = .1,
    volume = .04,
    type = "sine",
    delay = 0
) {

    if (!audioContext) {
        return;
    }


    const ctx =
        audioContext;


    const oscillator =
        ctx.createOscillator();


    const gain =
        ctx.createGain();


    oscillator.type =
        type;


    oscillator.frequency.value =
        frequency;


    const start =
        ctx.currentTime +
        delay;


    const end =
        start +
        duration;


    gain.gain.setValueAtTime(
        .0001,
        start
    );


    gain.gain.exponentialRampToValueAtTime(
        volume,
        start + .02
    );


    gain.gain.exponentialRampToValueAtTime(
        .0001,
        end
    );


    oscillator.connect(gain);

    gain.connect(
        ctx.destination
    );


    oscillator.start(start);

    oscillator.stop(
        end + .02
    );

}


function playCatSpeech() {

    getAudioContext();


    playTone(
        510,
        .08,
        .035,
        "square",
        0
    );


    playTone(
        570,
        .08,
        .03,
        "square",
        .13
    );


    playTone(
        620,
        .16,
        .03,
        "square",
        .27
    );


    playTone(
        550,
        .08,
        .025,
        "square",
        .48
    );

}


function playSuccessSound() {

    getAudioContext();


    playTone(
        523,
        .1,
        .045,
        "sine",
        0
    );


    playTone(
        659,
        .1,
        .045,
        "sine",
        .09
    );


    playTone(
        784,
        .18,
        .04,
        "sine",
        .18
    );

}


function playWrongSound() {

    getAudioContext();


    playTone(
        260,
        .16,
        .045,
        "square",
        0
    );


    playTone(
        195,
        .23,
        .04,
        "square",
        .13
    );

}


function playAnomalySound() {

    getAudioContext();


    playTone(
        180,
        .22,
        .035,
        "sawtooth",
        0
    );


    playTone(
        155,
        .28,
        .025,
        "sawtooth",
        .12
    );

}


function playAnomalySuccessSound() {

    getAudioContext();


    playTone(
        320,
        .08,
        .025,
        "square",
        0
    );


    playTone(
        480,
        .08,
        .025,
        "square",
        .08
    );


    playTone(
        720,
        .11,
        .03,
        "square",
        .16
    );


    playTone(
        960,
        .15,
        .025,
        "sine",
        .25
    );

}


function playCoinSound() {

    getAudioContext();


    playTone(
        880,
        .07,
        .025,
        "square",
        0
    );


    playTone(
        1175,
        .08,
        .02,
        "square",
        .07
    );

}


// MUSIC

const musicNotes = [

    261.63,
    329.63,
    392,
    329.63,

    293.66,
    349.23,
    440,
    349.23,

    246.94,
    329.63,
    392,
    329.63,

    261.63,
    329.63,
    440,
    392

];


function playMusicStep() {

    if (
        !musicEnabled ||
        !audioContext
    ) {

        return;

    }


    const note =
        musicNotes[
            musicStep %
            musicNotes.length
        ];


    playTone(
        note,
        1.2,
        .012,
        "sine"
    );


    playTone(
        note / 2,
        1.7,
        .008,
        "triangle"
    );


    if (
        musicStep % 4 === 0
    ) {

        playTone(
            note * 1.5,
            .65,
            .006,
            "sine",
            .25
        );

    }


    musicStep++;

}


function startMusic() {

    getAudioContext();


    musicEnabled =
        true;


    const button =
        document.getElementById(
            "musicButton"
        );


    button.textContent =
        "♪ MUSIC ON";


    button.classList.add(
        "on"
    );


    playMusicStep();


    clearInterval(
        musicInterval
    );


    musicInterval =
        setInterval(
            playMusicStep,
            1800
        );

}


function stopMusic() {

    musicEnabled =
        false;


    clearInterval(
        musicInterval
    );


    const button =
        document.getElementById(
            "musicButton"
        );


    button.textContent =
        "♪ MUSIC OFF";


    button.classList.remove(
        "on"
    );

}


function toggleMusic() {

    if (
        musicEnabled
    ) {

        stopMusic();

    }

    else {

        startMusic();

    }

}


// =========================================================
// RANDOM
// =========================================================

function randomItem(array) {

    return array[
        Math.floor(
            Math.random() *
            array.length
        )
    ];

}


// =========================================================
// SAVE
// =========================================================

function saveGame() {

    const saveData = {

        coins:
            game.coins,

        level:
            game.level,

        xp:
            game.xp,

        day:
            game.day,

        upgrades:
            game.upgrades

    };


    localStorage.setItem(

        "tinyCatCafeAnomalySave",

        JSON.stringify(
            saveData
        )

    );

}


// =========================================================
// LOAD
// =========================================================

function loadGame() {

    upgrades.forEach(
        upgrade => {

            game.upgrades[
                upgrade.id
            ] = 0;

        }
    );


    const saved =
        localStorage.getItem(
            "tinyCatCafeAnomalySave"
        );


    if (!saved) {
        return;
    }


    try {

        const data =
            JSON.parse(saved);


        game.coins =
            data.coins ?? 100;


        game.level =
            data.level ?? 1;


        game.xp =
            data.xp ?? 0;


        game.day =
            data.day ?? 1;


        game.upgrades = {

            ...game.upgrades,

            ...(data.upgrades || {})

        };

    }

    catch (error) {

        console.error(
            "Could not load save.",
            error
        );

    }

}


// =========================================================
// NAVIGATION
// =========================================================

function setupNavigation() {

    const cafeTab =
        document.getElementById(
            "cafeTab"
        );


    const shopTab =
        document.getElementById(
            "shopTab"
        );


    const cafeScreen =
        document.getElementById(
            "cafeScreen"
        );


    const shopScreen =
        document.getElementById(
            "shopScreen"
        );


    cafeTab.addEventListener(
        "click",
        () => {

            cafeTab.classList.add(
                "active"
            );


            shopTab.classList.remove(
                "active"
            );


            cafeScreen.classList.add(
                "active-screen"
            );


            shopScreen.classList.remove(
                "active-screen"
            );

        }
    );


    shopTab.addEventListener(
        "click",
        () => {

            shopTab.classList.add(
                "active"
            );


            cafeTab.classList.remove(
                "active"
            );


            shopScreen.classList.add(
                "active-screen"
            );


            cafeScreen.classList.remove(
                "active-screen"
            );


            createShop();

        }
    );

}


// =========================================================
// CATEGORIES
// =========================================================

function setupCategories() {

    const buttons =
        document.querySelectorAll(
            ".category-button"
        );


    buttons.forEach(
        button => {

            button.addEventListener(
                "click",
                () => {

                    buttons.forEach(
                        item =>
                            item.classList.remove(
                                "active"
                            )
                    );


                    button.classList.add(
                        "active"
                    );


                    game.category =
                        button.dataset.category;


                    createMenu();

                }
            );

        }
    );

}


function setupShopCategories() {

    const buttons =
        document.querySelectorAll(
            ".shop-category"
        );


    buttons.forEach(
        button => {

            button.addEventListener(
                "click",
                () => {

                    buttons.forEach(
                        item =>
                            item.classList.remove(
                                "active"
                            )
                    );


                    button.classList.add(
                        "active"
                    );


                    game.shopCategory =
                        button.dataset.shopCategory;


                    createShop();

                }
            );

        }
    );

}


// =========================================================
// PRODUCT VISUAL
// =========================================================

function productVisual(product) {

    if (
        product.type === "hot"
    ) {

        return `

            <div
                class="pixel-food hot"
                style="
                    --drink:${product.color};
                "
            >

                <span class="food-steam"></span>

                <span
                    class="food-steam second"
                ></span>

            </div>

        `;

    }


    if (
        product.type === "iced"
    ) {

        return `

            <div
                class="pixel-food iced"
                style="
                    --drink:${product.color};
                "
            ></div>

        `;

    }


    if (
        product.type === "cake"
    ) {

        return `

            <div
                class="pixel-food cake"
                style="
                    --cake:${product.color};
                    --cream-fill:${product.fill};
                    --top:${product.topping};
                "
            ></div>

        `;

    }


    if (
        product.type === "cookie"
    ) {

        return `
            <div class="pixel-food cookie"></div>
        `;

    }


    if (
        product.type === "croissant"
    ) {

        return `
            <div class="pixel-food croissant"></div>
        `;

    }


    if (
        product.type === "donut"
    ) {

        return `

            <div
                class="pixel-food donut"
                style="
                    --cake:${product.color};
                "
            ></div>

        `;

    }


    return `

        <div
            class="pixel-food muffin"
            style="
                --cake:${product.color};
            "
        ></div>

    `;

}


// =========================================================
// MENU
// =========================================================

function createMenu() {

    menuButtons.innerHTML =
        "";


    const filtered =
        products.filter(

            product =>
                product.category ===
                game.category

        );


    filtered.forEach(
        product => {

            const button =
                document.createElement(
                    "button"
                );


            button.className =
                "menu-item";


            button.innerHTML = `

                ${productVisual(product)}

                <span class="product-name">

                    ${product.name}

                </span>

            `;


            button.addEventListener(
                "click",
                () => {

                    prepareProduct(
                        product,
                        button
                    );

                }
            );


            menuButtons.appendChild(
                button
            );

        }
    );

}


// =========================================================
// PREPARATION
// =========================================================

function preparationTime(
    product
) {

    const speedLevel =
        game.upgrades
            .fasterPreparation || 0;


    const multiplier =
        1 -
        speedLevel *
        .12;


    return Math.max(
        180,
        product.prep *
        multiplier
    );

}


function prepareProduct(
    product,
    button
) {

    if (
        game.preparing ||
        game.customerChanging ||
        game.shiftPaused
    ) {

        return;

    }


    if (
        game.tray.length >= 4
    ) {

        showMessage(
            "The serving tray is full.",
            false
        );

        return;

    }


    game.preparing =
        true;


    serveButton.disabled =
        true;


    button.disabled =
        true;


    coffeeMachine.classList.add(
        "working"
    );


    preparationText.textContent =
        `PREPARING ${product.name}`;


    prepFill.style.transition =
        "none";


    prepFill.style.width =
        "0%";


    const time =
        preparationTime(
            product
        );


    requestAnimationFrame(
        () => {

            requestAnimationFrame(
                () => {

                    prepFill.style.transition =
                        `${time}ms linear`;


                    prepFill.style.width =
                        "100%";

                }
            );

        }
    );


    setTimeout(
        () => {

            game.tray.push(
                product
            );


            updateTray();


            game.preparing =
                false;


            serveButton.disabled =
                false;


            button.disabled =
                false;


            coffeeMachine
                .classList
                .remove(
                    "working"
                );


            preparationText.textContent =
                "READY";


            prepFill.style.transition =
                "none";


            prepFill.style.width =
                "0%";


            playTone(
                690,
                .06,
                .015,
                "square"
            );

        },
        time
    );

}


// =========================================================
// TRAY
// =========================================================

function updateTray() {

    trayItems.innerHTML =
        "";


    trayCount.textContent =
        `${game.tray.length} / 4`;


    if (
        game.tray.length === 0
    ) {

        trayItems.innerHTML = `

            <span class="empty-tray">
                Tray is empty
            </span>

        `;

        return;

    }


    game.tray.forEach(
        (product,index) => {

            const item =
                document.createElement(
                    "button"
                );


            item.className =
                "tray-item";


            item.textContent =
                product.name;


            item.addEventListener(
                "click",
                () => {

                    if (
                        game.preparing
                    ) {
                        return;
                    }


                    game.tray.splice(
                        index,
                        1
                    );


                    updateTray();

                }
            );


            trayItems.appendChild(
                item
            );

        }
    );

}


function clearTray() {

    if (
        game.preparing
    ) {
        return;
    }


    game.tray = [];


    updateTray();

}


// =========================================================
// ANOMALY CHANCE
// =========================================================

function anomalyChance() {

    return Math.min(

        .10 +

        (
            game.day - 1
        )

        * .025,

        .32

    );

}


// =========================================================
// QUEUE
// =========================================================

function queueSize() {

    return (

        2 +

        (
            game.upgrades
                .waitingArea || 0
        )

    );

}


function createQueuedCat() {

    return randomItem(cats);

}


function fillQueue() {

    while (
        game.queue.length <
        queueSize()
    ) {

        game.queue.push(
            createQueuedCat()
        );

    }


    updateQueue();

}


function updateQueue() {

    queueContainer.innerHTML =
        "";


    game.queue.forEach(
        cat => {

            const icon =
                document.createElement(
                    "div"
                );


            icon.className =
                "queue-cat";


            icon.style.setProperty(
                "--mini-color",
                cat.color
            );


            queueContainer.appendChild(
                icon
            );

        }
    );

}


// =========================================================
// ORDER
// =========================================================

function orderSize() {

    const difficultyLevel =

        game.level +

        Math.floor(
            game.day / 2
        );


    const roll =
        Math.random();


    if (
        difficultyLevel <= 2
    ) {
        return 1;
    }


    if (
        difficultyLevel <= 4
    ) {

        return (
            roll < .55
                ? 1
                : 2
        );

    }


    if (
        difficultyLevel <= 7
    ) {

        if (
            roll < .20
        ) {
            return 1;
        }


        if (
            roll < .80
        ) {
            return 2;
        }


        return 3;

    }


    if (
        roll < .10
    ) {
        return 1;
    }


    if (
        roll < .45
    ) {
        return 2;
    }


    if (
        roll < .87
    ) {
        return 3;
    }


    return 4;

}


function generateOrder() {

    game.order =
        [];


    const size =
        orderSize();


    while (
        game.order.length <
        size
    ) {

        const product =
            randomItem(products);


        const exists =
            game.order.some(

                item =>
                    item.id ===
                    product.id

            );


        if (!exists) {

            game.order.push(
                product
            );

        }

    }


    const labels = [

        "EASY",
        "NORMAL",
        "HARD",
        "EXPERT"

    ];


    difficulty.textContent =
        labels[size - 1];

}


function generateOrderText() {

    const names =
        game.order.map(
            product =>
                product.name
        );


    let text;


    if (
        names.length === 1
    ) {

        text =
            names[0];

    }


    else if (
        names.length === 2
    ) {

        text =
            `${names[0]} and ${names[1]}`;

    }


    else {

        const last =
            names.pop();


        text =
            `${names.join(", ")} and ${last}`;

    }


    const phrases = [

        `I'd like ${text}, please.`,

        `Could I have ${text}?`,

        `Can I order ${text}, please?`,

        `I'll have ${text}.`,

        `Hello! I'd love ${text}, please.`

    ];


    orderText.textContent =
        randomItem(
            phrases
        );


    setTimeout(
        playCatSpeech,
        180
    );

}


// =========================================================
// CAT APPEARANCE
// =========================================================

function setCatAppearance() {

    game.currentAnomaly =
        null;


    game.isAnomaly =

        Math.random() <
        anomalyChance();


    pixelCat.style.filter =
        "";


    pixelCat.className =
        `pixel-cat ${game.currentCat.style}`;


    cafeScene.classList.remove(
        "anomaly-active"
    );


    if (
        game.isAnomaly
    ) {

        game.currentAnomaly =
            randomItem(
                anomalyTypes
            );


        pixelCat.classList.add(
            game.currentAnomaly
                .className
        );


        cafeScene.classList.add(
            "anomaly-active"
        );


        if (
            game.upgrades
                .anomalyScanner
        ) {

            pixelCat.style.filter =
                "brightness(1.15) drop-shadow(0 0 7px #ad79ba)";

        }

    }

}


// =========================================================
// CUSTOMER
// =========================================================

function createCustomer() {

    if (
        game.shiftPaused
    ) {

        return;

    }


    clearInterval(
        game.timer
    );


    game.customerChanging =
        false;


    game.tray =
        [];


    updateTray();


    fillQueue();


    game.currentCat =
        game.queue.shift();


    fillQueue();


    catName.textContent =
        game.currentCat.name;


    setCatAppearance();


    generateOrder();


    generateOrderText();


    customer.classList.remove(
        "leaving"
    );


    void customer.offsetWidth;


    customer.classList.add(
        "entering"
    );


    startTimer();

}


function customerLeaves(
    callback
) {

    if (
        game.customerChanging
    ) {

        return;

    }


    game.customerChanging =
        true;


    clearInterval(
        game.timer
    );


    customer.classList.remove(
        "entering"
    );


    customer.classList.add(
        "leaving"
    );


    setTimeout(
        () => {

            customer.classList.remove(
                "leaving"
            );


            callback();

        },
        700
    );

}


// =========================================================
// TIMER
// =========================================================

function orderTime() {

    const upgradeBonus =

        (
            game.upgrades
                .espressoMachine || 0
        )

        * 2;


    const orderBonus =

        Math.max(
            0,
            game.order.length - 1
        )

        * 3;


    return (
        25 +
        upgradeBonus +
        orderBonus
    );

}


function startTimer() {

    game.maxTime =
        orderTime();


    game.timeLeft =
        game.maxTime;


    updateTimer();


    game.timer =
        setInterval(
            () => {

                game.timeLeft--;


                updateTimer();


                if (
                    game.timeLeft <= 0
                ) {

                    timeout();

                }

            },
            1000
        );

}


function updateTimer() {

    timerText.textContent =
        game.timeLeft;


    const percent =
        Math.max(

            0,

            game.timeLeft /
            game.maxTime *
            100

        );


    timerFill.style.width =
        `${percent}%`;


    if (
        percent <= 25
    ) {

        timerFill.style.background =
            "#c25d64";

    }


    else if (
        percent <= 50
    ) {

        timerFill.style.background =
            "#d19a59";

    }


    else {

        timerFill.style.background =
            "#739568";

    }

}


// =========================================================
// CHECK ORDER
// =========================================================

function trayIsCorrect() {

    const correct =
        game.order
            .map(
                item =>
                    item.id
            )
            .sort();


    const tray =
        game.tray
            .map(
                item =>
                    item.id
            )
            .sort();


    return (

        JSON.stringify(
            correct
        )

        ===

        JSON.stringify(
            tray
        )

    );

}


// =========================================================
// SERVE
// =========================================================

function serveOrder() {

    if (
        game.preparing ||
        game.customerChanging ||
        game.shiftPaused
    ) {

        return;

    }


    if (
        game.tray.length === 0
    ) {

        showMessage(
            "Prepare something first.",
            false
        );

        return;

    }


    // Serving anomaly = heart lost

    if (
        game.isAnomaly
    ) {

        playAnomalySound();


        loseHeart(
            "You served an anomalous customer."
        );


        resolveCustomer(
            false
        );


        return;

    }


    if (
        trayIsCorrect()
    ) {

        successfulOrder();

    }

    else {

        playWrongSound();


        loseHeart(
            "Wrong order."
        );


        game.combo =
            0;


        game.tray =
            [];


        updateTray();


        updateUI();

    }

}


// =========================================================
// REPORT ANOMALY
// =========================================================

function reportAnomaly() {

    if (
        game.customerChanging ||
        game.shiftPaused
    ) {

        return;

    }


    if (
        game.isAnomaly
    ) {

        clearInterval(
            game.timer
        );


        const capturedAnomaly =
            game.currentAnomaly;


        const reward =
            35 +
            game.day *
            5;


        game.coins +=
            reward;


        game.shiftCoinsEarned +=
            reward;


        game.shiftAnomalies++;


        game.combo++;


        updateBestCombo();


        showMessage(

            `Anomaly confirmed! +${reward} coins`,

            true

        );


        // =================================================
        // FINAL PIXEL GLITTER EFFECT
        // =================================================

        if (
            capturedAnomaly
        ) {

            explodePixelGlitter(
                capturedAnomaly
                    .glitter
            );

        }


        playAnomalySuccessSound();


        setTimeout(
            playCoinSound,
            240
        );


        updateUI();


        saveGame();


        resolveCustomer(
            true
        );


        return;

    }


    // FALSE REPORT

    playWrongSound();


    game.combo =
        0;


    loseHeart(
        "That was a normal customer."
    );


    resolveCustomer(
        false
    );

}


// =========================================================
// SUCCESS
// =========================================================

function successfulOrder() {

    clearInterval(
        game.timer
    );


    game.combo++;


    updateBestCombo();


    const reward =
        calculateReward();


    game.coins +=
        reward;


    game.shiftCoinsEarned +=
        reward;


    game.shiftPerfect++;


    const xp =
        20 +
        game.order.length *
        8;


    game.xp +=
        xp;


    playSuccessSound();


    setTimeout(
        playCoinSound,
        180
    );


    showMessage(

        `Perfect order! +${reward} coins`,

        true

    );


    checkLevel();


    updateUI();


    saveGame();


    resolveCustomer(
        true
    );

}


// =========================================================
// REWARD
// =========================================================

function calculateReward() {

    let reward =

        18 +

        game.order.length *
        14;


    reward +=

        Math.floor(
            game.timeLeft *
            .55
        );


    reward +=

        game.combo *

        (
            2 +

            (
                game.upgrades
                    .comboBonus || 0
            )

            * 2
        );


    reward *=

        1 +

        (
            game.upgrades
                .tipJar || 0
        )

        * .10;


    if (
        game.upgrades
            .premiumCounter
    ) {

        reward *=
            1.10;

    }


    if (
        game.upgrades
            .premiumMenu
    ) {

        reward *=
            1.15;

    }


    reward *=

        1 +

        (
            game.upgrades
                .advertising || 0
        )

        * .15;


    if (
        game.upgrades
            .extraTables
    ) {

        reward +=
            8;

    }


    return Math.floor(
        reward
    );

}


// =========================================================
// TIMEOUT
// =========================================================

function timeout() {

    clearInterval(
        game.timer
    );


    if (
        game.isAnomaly
    ) {

        showMessage(
            "The strange customer disappeared.",
            false
        );


        playAnomalySound();


        resolveCustomer(
            false
        );


        return;

    }


    game.combo =
        0;


    playWrongSound();


    loseHeart(
        `${game.currentCat.name} left before being served.`
    );


    resolveCustomer(
        false
    );

}


// =========================================================
// HEARTS
// =========================================================

function loseHeart(
    reason
) {

    game.hearts--;


    showMessage(
        `${reason} -1 heart`,
        false
    );


    updateUI();


    if (
        game.hearts <= 0
    ) {

        clearInterval(
            game.timer
        );


        game.shiftPaused =
            true;


        setTimeout(
            showGameOver,
            550
        );

    }

}


// =========================================================
// COMBO
// =========================================================

function updateBestCombo() {

    if (
        game.combo >
        game.bestCombo
    ) {

        game.bestCombo =
            game.combo;

    }

}


// =========================================================
// CUSTOMER RESOLUTION
// =========================================================

function resolveCustomer() {

    if (
        game.hearts <= 0
    ) {

        return;

    }


    game.shiftResolved++;


    updateUI();


    if (
        game.shiftResolved >=
        game.shiftGoal
    ) {

        clearInterval(
            game.timer
        );


        game.shiftPaused =
            true;


        setTimeout(
            showDayComplete,
            650
        );


        return;

    }


    customerLeaves(
        createCustomer
    );

}


// =========================================================
// DAY COMPLETE
// =========================================================

function showDayComplete() {

    const bonus =

        40 +

        game.day *
        20 +

        game.hearts *
        15 +

        game.shiftAnomalies *
        10;


    game.coins +=
        bonus;


    game.shiftCoinsEarned +=
        bonus;


    document
        .getElementById(
            "resultCustomers"
        )
        .textContent =
        game.shiftResolved;


    document
        .getElementById(
            "resultPerfect"
        )
        .textContent =
        game.shiftPerfect;


    document
        .getElementById(
            "resultAnomalies"
        )
        .textContent =
        game.shiftAnomalies;


    document
        .getElementById(
            "resultCombo"
        )
        .textContent =
        game.bestCombo;


    document
        .getElementById(
            "resultCoins"
        )
        .textContent =
        game.shiftCoinsEarned;


    document
        .getElementById(
            "resultHearts"
        )
        .textContent =
        game.hearts;


    document
        .getElementById(
            "resultBonus"
        )
        .textContent =
        `+${bonus} COINS`;


    document
        .getElementById(
            "dayCompleteModal"
        )
        .classList
        .add("show");


    playSuccessSound();


    saveGame();

}


// =========================================================
// NEXT DAY
// =========================================================

function nextDay() {

    document
        .getElementById(
            "dayCompleteModal"
        )
        .classList
        .remove("show");


    game.day++;


    startNewDay();

}


// =========================================================
// NEW DAY
// =========================================================

function startNewDay() {

    clearInterval(
        game.timer
    );


    game.hearts =
        3;


    game.combo =
        0;


    game.bestCombo =
        0;


    game.shiftResolved =
        0;


    game.shiftPerfect =
        0;


    game.shiftAnomalies =
        0;


    game.shiftCoinsEarned =
        0;


    game.dayStartCoins =
        game.coins;


    game.shiftPaused =
        false;


    game.customerChanging =
        false;


    game.queue =
        [];


    game.tray =
        [];


    updateDayNight();


    fillQueue();


    updateUI();


    saveGame();


    createCustomer();

}


// =========================================================
// GAME OVER
// =========================================================

function showGameOver() {

    document
        .getElementById(
            "gameOverModal"
        )
        .classList
        .add("show");


    playWrongSound();

}


// =========================================================
// RETRY
// =========================================================

function retryDay() {

    document
        .getElementById(
            "gameOverModal"
        )
        .classList
        .remove("show");


    game.coins =
        game.dayStartCoins;


    startNewDay();

}


// =========================================================
// DAY / NIGHT
// =========================================================

function updateDayNight() {

    const night =
        game.day % 2 === 0;


    cafeScene.classList.toggle(
        "night-mode",
        night
    );


    cafeScene.classList.toggle(
        "day-mode",
        !night
    );


    timeOfDay.classList.toggle(
        "night",
        night
    );


    timeOfDay.textContent =
        night
            ? "NIGHT"
            : "DAY";

}


// =========================================================
// XP
// =========================================================

function xpNeeded() {

    return (

        100 +

        (
            game.level - 1
        )

        * 60

    );

}


function checkLevel() {

    let needed =
        xpNeeded();


    while (
        game.xp >= needed
    ) {

        game.xp -=
            needed;


        game.level++;


        const reward =
            game.level *
            25;


        game.coins +=
            reward;


        game.shiftCoinsEarned +=
            reward;


        showLevelModal(
            reward
        );


        needed =
            xpNeeded();

    }

}


function showLevelModal(
    reward
) {

    document
        .getElementById(
            "levelModalText"
        )
        .textContent =

        `Your café reached level ${game.level}. You received ${reward} bonus coins.`;


    document
        .getElementById(
            "levelModal"
        )
        .classList
        .add("show");


    playSuccessSound();

}


// =========================================================
// SHOP
// =========================================================

function upgradePrice(
    upgrade
) {

    const current =
        game.upgrades[
            upgrade.id
        ] || 0;


    return Math.floor(

        upgrade.basePrice *

        Math.pow(
            1.65,
            current
        )

    );

}


function createShop() {

    upgradeContainer.innerHTML =
        "";


    shopCoins.textContent =
        game.coins;


    const filtered =
        upgrades.filter(

            upgrade =>
                upgrade.category ===
                game.shopCategory

        );


    filtered.forEach(
        upgrade => {

            const level =
                game.upgrades[
                    upgrade.id
                ] || 0;


            const maxed =
                level >=
                upgrade.maxLevel;


            const price =
                upgradePrice(
                    upgrade
                );


            const card =
                document.createElement(
                    "article"
                );


            card.className =
                "upgrade-card";


            card.innerHTML = `

                <div
                    class="upgrade-picture"
                    style="
                        --upgrade-color:
                        ${upgrade.color};
                    "
                ></div>


                <h3>
                    ${upgrade.name}
                </h3>


                <p>
                    ${upgrade.description}
                </p>


                <div class="upgrade-level">

                    LEVEL
                    ${level}
                    /
                    ${upgrade.maxLevel}

                </div>


                <button
                    class="buy-button"
                    ${maxed ? "disabled" : ""}
                >

                    ${
                        maxed
                        ?
                        "MAX / OWNED"
                        :
                        `BUY · ${price} COINS`
                    }

                </button>

            `;


            const button =
                card.querySelector(
                    ".buy-button"
                );


            if (
                !maxed
            ) {

                button.addEventListener(
                    "click",
                    () => {

                        buyUpgrade(
                            upgrade
                        );

                    }
                );

            }


            upgradeContainer.appendChild(
                card
            );

        }
    );

}


function buyUpgrade(
    upgrade
) {

    const current =
        game.upgrades[
            upgrade.id
        ] || 0;


    if (
        current >=
        upgrade.maxLevel
    ) {

        return;

    }


    const price =
        upgradePrice(
            upgrade
        );


    if (
        game.coins <
        price
    ) {

        showMessage(
            "Not enough coins.",
            false
        );


        playWrongSound();


        return;

    }


    game.coins -=
        price;


    game.upgrades[
        upgrade.id
    ]++;


    playCoinSound();


    applyUpgrades();


    updateUI();


    fillQueue();


    createShop();


    saveGame();

}


// =========================================================
// APPLY UPGRADES
// =========================================================

function applyUpgrades() {

    document.body.classList.toggle(

        "has-plants",

        game.upgrades
            .plants > 0

    );


    document.body.classList.toggle(

        "has-fairy-lights",

        game.upgrades
            .fairyLights > 0

    );


    document.body.classList.toggle(

        "has-premium-counter",

        game.upgrades
            .premiumCounter > 0

    );


    document.body.classList.toggle(

        "has-tables",

        game.upgrades
            .extraTables > 0

    );

}


// =========================================================
// MESSAGE
// =========================================================

function showMessage(
    text,
    good
) {

    message.textContent =
        text;


    message.style.color =
        good
            ? "#507549"
            : "#ad5157";


    setTimeout(
        () => {

            if (
                message.textContent ===
                text
            ) {

                message.textContent =
                    "";

            }

        },
        2600
    );

}


// =========================================================
// UI
// =========================================================

function heartsText() {

    let result =
        "";


    for (
        let i = 0;
        i < 3;
        i++
    ) {

        result +=

            i <
            game.hearts

            ? "♥ "

            : "♡ ";

    }


    return result.trim();

}


function updateUI() {

    coinsElement.textContent =
        game.coins;


    shopCoins.textContent =
        game.coins;


    levelElement.textContent =
        game.level;


    comboElement.textContent =
        game.combo;


    heartsElement.textContent =
        heartsText();


    dayNumber.textContent =
        game.day;


    shiftProgress.textContent =
        game.shiftResolved;


    shiftGoalElement.textContent =
        game.shiftGoal;


    anomalyRiskElement.textContent =

        `${Math.round(
            anomalyChance() *
            100
        )}%`;


    const needed =
        xpNeeded();


    xpText.textContent =
        `${game.xp} / ${needed} XP`;


    xpFill.style.width =

        `${Math.min(
            100,
            game.xp /
            needed *
            100
        )}%`;

}


// =========================================================
// RESET
// =========================================================

function resetGame() {

    const confirmation =
        confirm(
            "Reset all Tiny Cat Café progress?"
        );


    if (!confirmation) {
        return;
    }


    localStorage.removeItem(
        "tinyCatCafeAnomalySave"
    );


    location.reload();

}


// =========================================================
// EVENTS
// =========================================================

document
    .getElementById(
        "serveButton"
    )
    .addEventListener(
        "click",
        serveOrder
    );


document
    .getElementById(
        "clearButton"
    )
    .addEventListener(
        "click",
        clearTray
    );


document
    .getElementById(
        "anomalyButton"
    )
    .addEventListener(
        "click",
        reportAnomaly
    );


document
    .getElementById(
        "musicButton"
    )
    .addEventListener(
        "click",
        toggleMusic
    );


document
    .getElementById(
        "resetButton"
    )
    .addEventListener(
        "click",
        resetGame
    );


document
    .getElementById(
        "closeLevelModal"
    )
    .addEventListener(
        "click",
        () => {

            document
                .getElementById(
                    "levelModal"
                )
                .classList
                .remove("show");

        }
    );


document
    .getElementById(
        "nextDayButton"
    )
    .addEventListener(
        "click",
        nextDay
    );


document
    .getElementById(
        "retryDayButton"
    )
    .addEventListener(
        "click",
        retryDay
    );


// =========================================================
// START
// =========================================================

function startGame() {

    loadGame();


    setupNavigation();


    setupCategories();


    setupShopCategories();


    applyUpgrades();


    createMenu();


    updateDayNight();


    game.dayStartCoins =
        game.coins;


    updateUI();


    fillQueue();


    createCustomer();

}


startGame();
