let userCount=0;
let compCount=0;

let userScore= document.querySelector('#user-score');
let compScore= document.querySelector('#computer-score');
let msg= document.querySelector('#msg');

const choices= document.querySelectorAll('.choice');

const genCompChoice=()=>{
    let options=['rock', 'paper', 'scissor'];
    let compChoice= options[Math.floor(Math.random() * options.length)];
    return compChoice;
}

const playGame = (userChoice) => {
    const compChoice = genCompChoice();
    console.log(`User choice: ${userChoice}, Computer choice: ${compChoice}`);
    return compChoice;
}

choices.forEach((choice)=>{
    choice.addEventListener('click', () =>{
        const userId= choice.getAttribute('id');
        const compId = playGame(userId);
        if(userId === compId){
            console.log("It's a tie!");
            msg.innerText= 'Draw! Try again!';
            msg.style.backgroundColor = "black";
        }
        else if(userId === 'rock')
        {
            if(compId === 'paper')
            {
                console.log("Computer wins!");
                compCount++;
                compScore.textContent = compCount;
                msg.innerText= `Computer chose ${compId}. You lose!`;
                msg.style.backgroundColor = "red";
            }
            if(compId === 'scissor')
            {
                console.log("User wins!");
                userCount++;
                userScore.textContent = userCount;
                msg.innerText= `Computer chose ${compId}. You win!`;
                msg.style.backgroundColor = "green";
            }
        }
        else if(userId === 'paper')
        {
            if(compId === 'rock')
            {
                console.log("User wins!");
                userCount++;
                userScore.textContent = userCount;
                msg.innerText= `Computer chose ${compId}. You win!`;
                msg.style.backgroundColor = "green";
            }
            if(compId === 'scissor')
            {
                console.log("Computer wins!");
                compCount++;
                compScore.textContent = compCount;
                msg.innerText= `Computer chose ${compId}. You lose!`;
                msg.style.backgroundColor = "red";
            }
        }
        else if(userId === 'scissor')
        {
            if(compId === 'rock')
            {
                console.log("Computer wins!");
                compCount++;
                compScore.textContent = compCount;
                msg.innerText= `Computer chose ${compId}. You lose!`;
                msg.style.backgroundColor = "red";
            }
            if(compId === 'paper')
            {
                console.log("User wins!");
                userCount++;
                userScore.textContent = userCount;
                msg.innerText= `Computer chose ${compId}. You win!`;
                msg.style.backgroundColor = "green";
            }
        }
});
});
