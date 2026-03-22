const words = [
    "abandon", "beacon", "candy", "dove", "eagle", "flame", "grape", "happy", "ice", "jungle", "kingdom", 
    "lunar", "mango", "noble", "ocean", "petal", "quest", "river", "shadow", "train", "umbrella",
    "vivid",  "whale", "basket", "yellow", "zebra", "angel", "brave", "crane", "dusk", "enigma", 
    "frost", "glow", "honey", "index", "juice", "knight", "magic", "night", "oasis", "pearl", "quill", "rose","scent", "tiger", "unity", "vortex", "wind", "xray", "yogurt", "zoned", "atlas", "bliss", "cider", "dawn", "epoch", "flame", "gauge", "heaven", "irony", "jolly", "koala", "lamb", "mint", "neon", "opal", 
    "plum", "quartz", "ruby", "sunset", "tango", "urban", "vogue", "wave", "xerox", "yearn", "zephyr", 
    "aqua", "bold", "crisp", "dove", "edge", "forge", "grace", "hush", "ink", "jade", "kite", "leaf", "mist",
    "navy", "oak", "pale", "quilted", "rare", "stone", "tone", "vibes", "wisp", "yacht", "zeal", 
    "arc", "blaze", "core", "dust", "echo", "flint", "gaze", "halo", "iron", "june", "kale", "lime", "moss",
    "nest", "ore", "peach", "quail", "ridge", "snow", "tide", "use", "vow", "window", "xmas", "yoga", 
    "zoo", "amber", "breeze", "clover", "drift", "enjoy", "grin", "hatch", "icicle", "jazz", 
    "knack", "latch", "mocha", "nail", "open", "quiz", "rust", "sail", "tide", "ugly", "vowed", 
    "wool", "xenon", "yawned", "zone", "awe", "belt", "charm", "done", "elixir", "fawn", "gala", "hop", 
    "inc", "knot", "lump", "moon", "noon", "pier", "quiver", "ride", "stare", "twin", "unit", "vase", "wax", "yolk", "zoom", "arrow", "brick", "cloud", "dune", "eagle", "frost", "grip", 
    "haze", "ignite", "jacket", "lure", "mesh", "nest", "ogre", "puff", "quilt", "rave", "swoop", "track", 
    "urge", "view", "windy", "yell", "zen", "bolt", "clip", "deep", "flare", "heron", 
    "iris", "jolt", "key", "lily", "nook", "olive", "plow", "sage", "tick", 
    "uniform", "vibe", "whip", "yarn", "zoomed", "art", "blow", "foam", "gloom", 
    "hand", "joke", "knee", "loaf", "melt", "note", "roar", "slug", "tear", 
    "blank", "wait", "yawn", "zinc"
];

const textContainer = document.getElementById('text-container');
const timerElement = document.getElementById('timer');
const tryAgainButton = document.getElementById('try-again');
const finalScoreElement = document.getElementById('final-score');

let totalTyped = '';
let currentCharIndex = 0;
let errors = 0;
let longText = ''; 
let timeLeft = 60;
let timerInterval;
let typingStarted = false;

// Initialize the game
function init() {
    longText = generateLongText();
    textContainer.textContent = longText;
}

function shuffleArray(array) { 
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array; 
}

function generateLongText() {
    const shuffleWords = shuffleArray([...words]);
    return shuffleWords.join(' ');
}

function startTimer() {
    if (!typingStarted) {
        typingStarted = true;
        timerInterval = setInterval(() => {
            timeLeft--;
            timerElement.textContent = `Time left: ${timeLeft}s`;

            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                endTest();
            }
        }, 1000);
    }
}

function endTest() {
    timerElement.textContent = "Time's up!";
    
    // WPM Formula:
    const wordsCount = totalTyped.length / 5;
    const wpm = Math.round(wordsCount / (60 / 60)); 

    finalScoreElement.textContent = `Final WPM: ${wpm}`;
    textContainer.style.display = 'none';
    tryAgainButton.style.display = 'block';
}

document.addEventListener('keydown', (e) => {
    if (!typingStarted && e.key.length === 1) {
        startTimer();
    }

    if (e.key === 'Backspace') {
        if (totalTyped.length > 0) {
            currentCharIndex = Math.max(currentCharIndex - 1, 0);
            totalTyped = totalTyped.slice(0, -1);
        }
    } else if (e.key.length === 1 && !e.ctrlKey && !e.metaKey) {
        totalTyped += e.key;
        currentCharIndex++;
    }

    const textArray = longText.split('');
    textContainer.innerHTML = '';

    for (let i = 0; i < textArray.length; i++) {
        const span = document.createElement('span');

        if (i < totalTyped.length) {
            if (totalTyped[i] === textArray[i]) {
                span.classList.add('correct');
            } else {
                span.classList.add('error');
            }   
        }

        span.textContent = textArray[i];
        textContainer.appendChild(span);
    }

    if (totalTyped.length >= 20) {
        textContainer.scrollLeft = (totalTyped.length - 20) * 14;
    }
});

// Restart Game
tryAgainButton.addEventListener('click', () => {
    location.reload(); 
});

init();