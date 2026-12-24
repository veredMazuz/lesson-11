// ב
let secretWord = "Apple";
let hiddenWord = "";
let mistakes = 0;

function start() {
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
        if (hiddenWord === secretWord) {
            document.body.innerHTML += `<h2>כל הכבוד! ניצחת!</h2>`;
        } else {
            document.body.innerHTML += `<h2>נפסלת! המילה הייתה: ${secretWord}</h2>`;
        }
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

start();