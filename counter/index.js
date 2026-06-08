
const increaseCount = document.querySelector("#increase");
const decreaseCount = document.querySelector("#decrease");
const resetCount = document.querySelector("#reset");
const countLabel = document.querySelector("#counter");

let count = 0;


increaseCount.onclick = function(){
    count++;
    countLabel.textContent = count;
};

decreaseCount.onclick = function(){
    count--;
    countLabel.textContent = count;
};

resetCount.onclick = function(){
    count = 0;
    countLabel.textContent = count;
};


