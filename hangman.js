
// ב

let words = [
    "Apple",
    "Banana",
    "Orange",
    "Grape",
    "Mango",
    "Peach",
    "Cherry",
    "Lemon",
    "Melon",
    "Kiwi"
];

let guessedLetters = [];

let secretWord = "";
let hiddenWord = "";
let mistakes = 0;
let startDate;

const MILLISECONDS_IN_SECOND = 1000;
const SECONDS_IN_MINUTE = 60;


function start() {

    // איפוס המשתנים למשחק חדש
    startDate = new Date();
    mistakes = 0;
    guessedLetters = [];

    // הגרלת מילה רק אם נשארו מילים במערך
    if (words.length > 0) {

        let randomIndex = Math.floor(Math.random() * words.length);

        secretWord = words[randomIndex];

        // מחיקת המילה שהוגרלה מהמערך
        words.splice(randomIndex, 1);

        hiddenWord = "_".repeat(secretWord.length);

        render();
    }
    else {
        document.body.innerHTML = "<h2>נגמרו המילים במאגר!</h2>";
    }
}


function renderWord() {

    document.body.innerHTML += `<p>${hiddenWord.split("").join(" ")}</p>`;

}


function renderImage() {

    document.body.innerHTML += `<img src="images/${mistakes}.svg">`;

}


function renderKeyboard() {

    for (let i = "a".charCodeAt(0); i <= "z".charCodeAt(0); i++) {

        let letter = String.fromCharCode(i);

        let disabled = guessedLetters.includes(letter.toLowerCase());

        document.body.innerHTML +=
            `<button onclick="chooseLetter('${letter}')"
            ${disabled ? "disabled='disabled'" : ""}>
            ${letter}
            </button>`;
    }

}


function render() {

    document.body.innerHTML = '';

    renderImage();

    if (hiddenWord.toLowerCase() !== secretWord.toLowerCase() && mistakes < 7) {

        renderKeyboard();
        renderWord();

    }
    else {

        const duration = formatDuration(secondsFromDate(startDate));

        if (hiddenWord.toLowerCase() === secretWord.toLowerCase()) {

            document.body.innerHTML += `<h2>כל הכבוד! ניצחת!</h2>`;

        }
        else {

            document.body.innerHTML += `<h2>נפסלת! המילה הייתה: ${secretWord}</h2>`;

        }

        document.body.innerHTML += `<p>משך המשחק: ${duration}</p>`;

        // כפתור משחק חדש
        document.body.innerHTML +=
            `<button onclick="start()">משחק חדש</button>`;

    }

}


function chooseLetter(letter) {

    let lowerSecret = secretWord.toLowerCase();
    let lowerLetter = letter.toLowerCase();

    // הוספת האות למערך הניחושים
    guessedLetters.push(lowerLetter);

    let index = 0;

    if (lowerSecret.includes(lowerLetter)) {

        while (lowerSecret.indexOf(lowerLetter, index) !== -1) {

            index = lowerSecret.indexOf(lowerLetter, index);

            hiddenWord = hiddenWord.substring(0, index)
                + secretWord.charAt(index)
                + hiddenWord.substring(index + 1);

            index++;
        }

    }
    else {

        mistakes++;

    }

    render();

}


// ג1

function secondsFromDate(date) {

    const now = new Date();
    const difference = now - date;

    return Math.floor(difference / MILLISECONDS_IN_SECOND);

}


function formatDuration(num) {

    const minutes = Math.floor(num / SECONDS_IN_MINUTE);
    const seconds = num % SECONDS_IN_MINUTE;

    if (minutes === 0 && seconds === 0)
        return "0 שניות";

    if (minutes === 0 && seconds === 1)
        return "שנייה";

    if (minutes === 0)
        return `${seconds} שניות`;

    if (minutes === 1 && seconds === 0)
        return "דקה";

    if (minutes === 1 && seconds === 1)
        return "דקה ושנייה";

    if (minutes === 1)
        return `דקה ו-${seconds} שניות`;

    if (seconds === 0)
        return `${minutes} דקות`;

    if (seconds === 1)
        return `${minutes} דקות ושנייה`;

    return `${minutes} דקות ו-${seconds} שניות`;

}


start();
