// ב
let secretWord = "Apple";
let hiddenWord = "";
let mistakes = 0;
let startDate;
const MILLISECONDS_IN_SECOND = 1000;
const SECONDS_IN_MINUTE = 60;


function start (){
    startDate = new Date();
    hiddenWord = "_".repeat(secretWord.length);
    render();

}

function renderWord() {
document.body.innerHTML += `<p>${hiddenWord.split("").join(" ")}</p>`; 
}

function renderImage() {
document.body.innerHTML+= `<img src ="images/${mistakes}.svg">`;
}

function renderKeyboard() {
    for (let i = "a".charCodeAt(0); i <= "z".charCodeAt(0); i++) {
        let letter = String.fromCharCode(i);
       document.body.innerHTML += `<button onclick="chooseLetter('${letter}')">${letter}</button>`;
}

}

function render() {
    document.body.innerHTML = '';
    renderImage();

    if (hiddenWord !== secretWord && mistakes < 7) {
        renderKeyboard();
        renderWord();
    } else {
        const duration = formatDuration(secondsFromDate(startDate));

        if (hiddenWord === secretWord) {
            document.body.innerHTML += `<h2>כל הכבוד! ניצחת!</h2>`;
        } else {
            document.body.innerHTML += `<h2>נפסלת! המילה הייתה: ${secretWord}</h2>`;
        }

        document.body.innerHTML += `<p>משך המשחק: ${duration}</p>`;
    }
}

function chooseLetter(letter) {

    let lowerSecret = secretWord.toLowerCase();
    let lowerLetter = letter.toLowerCase();
    let index = 0;

    if (lowerSecret.includes(lowerLetter)) {

        while (lowerSecret.indexOf(lowerLetter, index) !== -1) {
            index = lowerSecret.indexOf(lowerLetter, index);

            hiddenWord = hiddenWord.substring(0, index)
                + secretWord.charAt(index)
                + hiddenWord.substring(index + 1);

            index++;
        }

    } else {
        mistakes++;
    }

    render();

}



//ג1



function secondsFromDate(date){
   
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