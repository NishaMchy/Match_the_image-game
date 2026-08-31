let cardsArray = [
        {
            'name': 'PYTHON',
            'img': '../Images/python-logo.jpeg'
        },
        {
            'name': 'CISCO',
            'img': '../Images/cisco-logo.jpeg'
        },
        {
            'name': 'DELL',
            'img': '../Images/dell-logo.jpeg'
        },
        {
        
            'name': 'GOOGLE',
            'img': '../Images/google-logo.jpeg'
        },
        {
            'name': 'HP',
            'img': '../Images/hp-logo.jpeg'
        },
        {
            'name': 'AMAZON',
            'img': '../Images/amazon-logo.jpeg'
        },
        {
            'name': 'MICROSOFT',
            'img': '../Images/microsoft-logo.jpeg'
        },
        {
            'name': 'WIPRO',
            'img': '../Images/wipro-logo.jpeg'
        },
        
    ];

    const clickSound= new Audio("../Audio/click-sound.mpeg");//changes
    const correctSound= new Audio("../Audio/correct.mpeg");
    const wrongSound= new Audio("../Audio/wrong.mpeg");
    const winSound= new Audio("../Audio/win-sound.mpeg");

//Duplicates the cards

let gameCard=[...cardsArray,...cardsArray];
let shuffledChild = gameCard.sort(() => 0.5 - Math.random());

const parentDiv=document.querySelector("#card-section")

    let clickCount = 0;
    let firstCard = "";
    let secondCard = "";


    // styling the match card
    const card_matches = () => {
        let card_selected = document.querySelectorAll('.card_selected');

        card_selected.forEach((curElem) => {
            curElem.classList.add('card_match')
        })

        let matchedCards = document.querySelectorAll('.card_match'); //change

        if (matchedCards.length === gameCard.length) {
        setTimeout(() => {
            winSound.currentTime = 0;
            winSound.play();

            document.getElementById("winner").style.display="block";

            // Falling Confetti
        const duration = 5000;
        const animationEnd = Date.now() + duration;

        const interval = setInterval(() => {

            if (Date.now() > animationEnd) {
                clearInterval(interval);
                return;
            }

            confetti({
                particleCount: 8,
                angle: 60,
                spread: 55,
                origin: { x: 0 }
            });

            confetti({
                particleCount: 8,
                angle: 120,
                spread: 55,
                origin: { x: 1 }
            });

        }, 200);
        }, 500);
    }
}
    


    // step 7

    const resetGame = () => {
        firstCard = "";
        secondCard = "";
        clickCount = 0;

        let card_selected = document.querySelectorAll('.card_selected');

        card_selected.forEach((curElem) => {
            curElem.classList.remove('card_selected')
        })

    }

    // step 4
    parentDiv.addEventListener('click', (event) => {
        let curCard = event.target;

        clickSound.currentTime=0;//changes
        clickSound.play();


        if(curCard.id === "card-section"){return false }

        clickCount ++;

        if(clickCount < 3){

            if(clickCount === 1){
                firstCard = curCard.parentNode.dataset.name;
                curCard.parentNode.classList.add('card_selected');
            }else{
                secondCard = curCard.parentNode.dataset.name;
                curCard.parentNode.classList.add('card_selected');
            }

            if(firstCard !== "" && secondCard !== ""){
                if(firstCard === secondCard){
                    // curCard.classList.add('card_match')

                    correctSound.currentTime=0;
                    correctSound.play();


                    setTimeout(() => {
                        card_matches()
                        resetGame()
                    }, 1000)

                }else{

                    wrongSound.currentTime=0;
                    wrongSound.play();

                    setTimeout(() => {
                        resetGame()
                    }, 1000)
                }
            }

        }

    })


    // step 1 to add the card
    for(let i=0; i<shuffledChild.length; i++){

        const childDiv = document.createElement("div")
        childDiv.classList.add("card")
        childDiv.dataset.name = shuffledChild[i].name;
        // childDiv.style.backgroundImage = `url(${shuffledChild[i].img})`;

        const front_div = document.createElement("div");
        front_div.classList.add("front-card")

        const back_div = document.createElement("div");
        back_div.classList.add("back-card")

        back_div.style.backgroundImage = `url(${shuffledChild[i].img})`;

        parentDiv.appendChild(childDiv)

        childDiv.appendChild(front_div)
        childDiv.appendChild(back_div)
    }
