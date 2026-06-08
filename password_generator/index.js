function generatePassword(length, includeLowercase, includeUppercase, includeNumbers, includeSymbols){
    const lowerChar = "abcdefghijklmnopqrstuvwxyz";
    const upperChar = "ABCDEFGHIJKKLMNOPQRSTUVWXYZ";
    const numChar = "0123456789";
    const symChar = "@!#$%&._-+()^*=";

    let allowedChars = "";
    let password = "";

    allowedChars += includeLowercase ? lowerChar : "";
    allowedChars += includeUppercase ? upperChar : "";
    allowedChars += includeNumbers ? numChar : "";
    allowedChars += includeSymbols ? symChar : "";

    for(let i = 0; i < length; i++){
        const ranIndex = Math.floor(Math.random() * allowedChars.length);
        password += allowedChars[ranIndex];
    }

    return password;
}


const passwordLength = 10;
const includeLowercase = true;
const includeUppercase = true;
const includeNumbers = true;
const includeSymbols = true;

const password = generatePassword(passwordLength,
                                  includeLowercase,
                                  includeUppercase,
                                  includeNumbers,
                                  includeSymbols);

                                  



const displayPass = document.querySelector("#pass");
displayPass.textContent = `Generated password: ${password}`;


