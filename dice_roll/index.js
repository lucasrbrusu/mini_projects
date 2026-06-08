
function rollDice(){
    const numDice = document.querySelector("#numDice").value;
    const diceResult = document.querySelector("#diceResult");
    const diceImages = document.querySelector("#diceImages");
    const values = [];
    const images = [];


    for(let i = 0; i < numDice; i++){
        const value = Math.floor(Math.random() * 6) + 1;
        const imageNumber = value === 1 ? 6 : value - 1;
        values.push(value);
        images.push(`<img src="dice_images/${imageNumber}.png" alt="Dice ${imageNumber}">`);
    }   



    diceResult.textContent = `dice: ${values.join(', ')}`;
    diceImages.innerHTML = images.join('');
}