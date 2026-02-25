let userScore = 0;
let computerScore = 0;

function playGame(userChoice){
    const choices = ['rock','paper','scissors'];
    const computerChoice = choices[Math.floor(Math.random() * 3)];

    let result = '';
    if(userChoice === computerChoice){
        result = "It' s a Draw!";
    }
    else if(
        (userChoice === 'rock' && computerChoice === 'scissors') ||
    (userChoice === 'paper' && computerChoice === 'rock') ||
(userChoice === 'scissors'  && computerChoice === 'paper')){
    result = "You Win!";
    userScore++;
}
else{
    result = "Compter Wins !";
    computerScore++;
}
document.getElementById('result').innerHTML = 
            `You chose <b>${userChoice}</b><br>
            Computer chose <b>${computerChoice}</b><br>
            <strong>${result}</strong>`;
            document.getElementById('userScore').innerText = userScore;
            document.getElementById('computerScore').innerText = computerScore;
}
function resetGame(){
    userScore = 0;
    computerScore = 0;
    document.getElementById('userScore').innerText = 0;
    document.getElementById('computerScore').innerText = 0;
    document.getElementById('result').innerHTML = '';
}