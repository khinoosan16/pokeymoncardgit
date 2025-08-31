    let cardOne;
    let cardTwo;
    let matchedCard = 0;

    function flipCard(e) {
    let clickCard = e.currentTarget;
    clickCard.classList.add("flip");

    if (cardOne !== clickCard) {
        if (!cardOne) {
        cardOne = clickCard;
        return;
        }
        cardTwo = clickCard;
        disable = true;
        matchCard(cardOne, cardTwo);
    }
    }

    function matchCard(img1, img2) {
    let image1 = img1.querySelector(".image");
    let image2 = img2.querySelector(".image");

    if (image1.src === image2.src) {
        cardOne.removeEventListener("click", flipCard);
        cardTwo.removeEventListener("click", flipCard);
        cardOne = '';
        cardTwo = '';
        matchedCard++;
        if (matchedCard === 8) {
        setTimeout(() => {
            shuffleCard();
        }, 1000);

        disable = false;
        return;
        }
        return;
    }

    setTimeout(() => {
        img1.classList.add("shake");
        img2.classList.add("shake");
    }, 400);

    setTimeout(() => {
        img1.classList.remove("flip", "shake");
        img2.classList.remove("flip", "shake");
        cardOne = "";
        cardTwo = "";
    }, 1200);
    }

    function shuffleCard() {
    matchedCard = 0;
    disable = false;

    let arr = [1, 2, 3, 4, 5, 6, 7, 8, 1, 2, 3, 4, 5, 6, 7, 8];
    arr.sort(() => Math.random() - 0.5);

    document.querySelectorAll(".card").forEach((card, index) => {
        card.classList.remove("flip");

        let imageTag = card.querySelector(".image");
        imageTag.src = `./img/img${arr[index]}.png`;

        card.addEventListener("click", flipCard);
    });
    }

    shuffleCard();

    document.querySelectorAll(".card").forEach((card) => {
    card.addEventListener("click", flipCard);
    });
