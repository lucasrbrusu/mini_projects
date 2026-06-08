
const textBox = document.querySelector("#textBox");
const toFaran = document.querySelector("#toFaran");
const toCelc = document.querySelector("#toCelc");
const result = document.querySelector("#result");
let temp;



function convert(){


    if(toFaran.checked){
        temp = Number(textBox.value);
        temp = temp * 9 / 5 + 32;
        result.textContent = temp.toFixed(1) + "*F";
    }
    else if(toCelc.checked){
        temp = Number(textBox.value);
        temp = (temp - 32) * (5/9);
        result.textContent = temp.toFixed(1) + "*C";
    }
    else{
        result.textContent = "Select a unit";
    }



}
