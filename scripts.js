let userInput = document.getElementById("user__input");
const resultBox = document.getElementById("result__box");
const submitButton = document.getElementById("submit__btn");
const romanResult = document.getElementById("roman__result");

let result = "";

const romanNumerals = [
    {
        numeral: "M",
        numberAssignment: 1000
    },
    {
        numeral: "CM",
        numberAssignment: 900
    },
    {
        numeral: "D",
        numberAssignment: 500
    },
    {
        numeral: "CD",
        numberAssignment: 400
    },
    {
        numeral: "C",
        numberAssignment: 100
    },
    {
        numeral: "XC",
        numberAssignment: 90
    },
    {
        numeral: "L",
        numberAssignment: 50
    },
    {
        numeral: "XL",
        numberAssignment: 40
    },
    {
        numeral: "X",
        numberAssignment: 10
    },
    {
        numeral: "IX",
        numberAssignment: 9
    },
    {
        numeral: "V",
        numberAssignment: 5
    },
    {
        numeral: "IV",
        numberAssignment: 4
    },
    {
        numeral: "I",
        numberAssignment: 1
    }
]

submitButton.addEventListener("click", () => {
    romanResult.innerText = userInput.value;  
    resultBox.style.display = "none" ? "block" : "none";
    convertInput(userInput.value);
});

userInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
    romanResult.innerText = userInput.value;  
    resultBox.style.display = "none" ? "block" : "none";
    convertInput(userInput.value);
    } else {
        return;
    }
});

function convertInput() {
    let intInput = parseInt(userInput.value);
    console.log(intInput);

    if (!intInput) {
        romanResult.textContent = "Please enter a valid number";
    }   else if (intInput >= 4000) {
        romanResult.textContent = "Please enter a number less than or equal to 3999";
    }   else if (intInput < 0) {
        romanResult.textContent = "Please enter a number greater than or equal to 1";
    }
    
    
    
    
    else {    
    romanNumerals.forEach(({numberAssignment, numeral}) => {
        while (intInput >= numberAssignment) {
            intInput -= numberAssignment;
            result += numeral;
        } 
    });
    console.log(result)
    romanResult.innerText = result;
    reset();
    }
}

function reset() {
    result=""
}

console.log(romanNumerals[0].numberAssignment);
console.log(romanNumerals[0].numeral);