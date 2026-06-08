const min = 0;
const max = 10;
const ans = Math.floor(Math.random() * (max - min + 1)) + min;

let attempts = 0;
let guess;

let running = true;

while(running){

    guess = window.prompt(`Enter a number between ${min} and ${max}`);
    guess = Number(guess);

    if(isNaN(guess)){
        window.alert("You didn't enter a number");
    }
    else if(guess < min || guess > max){
        window.alert("Please enter a valid number")
    }
    else{
        attempts++;
        if(guess < ans){
            window.alert("Guess was too low!");


        }
        else if(guess > ans){
            window.alert("Guess was too high!");

        }
        else{
            window.alert(`Guess was correct! The answer was ${ans}. It took you ${attempts} attempts.`);
            running = false;
        }
    }
    

}




