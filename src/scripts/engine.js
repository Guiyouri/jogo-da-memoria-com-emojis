const emojis = [
    "😺",
    "😺",
    "🐵",
    "🐵",
    "🐶",
    "🐶",
    "🐺",
    "🐺",
    "🦁",
    "🦁",
    "🐮",
    "🐮",
];

let openCards = [];

let canPlay = false;

let shuffleEmojis = emojis.sort(() => (Math.random() > 0.5 ? 2 : -1));

for (let i = 0; i < emojis.length; i++) {
    let box = document.createElement("div");
    box.className = "item";
    box.innerHTML = shuffleEmojis[i];
    box.onclick = handleClick;
    document.querySelector(".game").appendChild(box);
}

setTimeout(() => {
    document.querySelectorAll(".item").forEach(card =>{
        card.classList.remove("boxOpen");
    });
}, 100);

setTimeout(() => {
    document.querySelectorAll(".item").forEach(card  => {
        card.classList.remove("boxOpen");
    });
    canPlay = true;
}, 2000);

function handleClick() {
    if (!canPlay) return;

    if (openCards.length < 2) {
        this.classList.add("boxOpen");
        openCards.push(this);
    }

    if (openCards.length == 2) {
        setTimeout(checkMatch, 500);
    }
    console.log(openCards)
}
function checkMatch() {
    if (openCards[0].innerHTML === openCards[1].innerHTML) {
        openCards[0].classList.add
            ("boxMatch");
        openCards[1].classList.add
            ("boxMatch");
    } else {
        openCards[0].classList.remove
            ("boxOpen");
        openCards[1].classList.remove
            ("boxOpen");
    }
    openCards = [];

    if (document.querySelectorAll(".boxMatch").length === emojis.length) {
        alert("Você venceu !");
    }
}