const question = document.getElementById("question");
const yes = document.getElementById("yes");
const no = document.getElementById("no");
const image = document.getElementById("valentineImage");
const specialButton = document.getElementById("special");

const flower = "flower.html";

let noTexts = [
  "Are you sure?",
  "Really sure?",
  "Think again 😢",
  "Last chance!",
  "My heart is breaking",
  "please my gorgeous wife",
  "please my girl",
  "please my woman",
  "pleaseeeeeee",
  
];

let index = 0;

no.addEventListener("click", function () {
  if (index < noTexts.length) {
    question.innerText = noTexts[index];
    index++;
  }
});

no.addEventListener("click", function() {
        image.src = "cat.jpg";
        specialButton.style.display = "none";
    });

yes.addEventListener("click", function() {
        image.src = "cat.jpg";
        specialButton.style.display = "inline-block";
    });

    
yes.addEventListener("click", function () {
  question.innerText = "YAYYY I PROMISE THAT I WONT LET YOU DOWN AND ALWAYS BE THERE WHEN YOU NEED ME I LOVE YOUUU";

specialButton.addEventListener("click", function() {
        window.location.href = flower; 
    });
});