const cells = document.querySelectorAll(".cell");
const statusText = document.getElementById("status");

let currentPlayer = "X";
let gameActive = true;

const winPatterns = [
[0,1,2],
[3,4,5],
[6,7,8],
[0,3,6],
[1,4,7],
[2,5,8],
[0,4,8],
[2,4,6]
];

cells.forEach(cell => {
    cell.addEventListener("click", cellClick);
});

function cellClick(){
    if(this.textContent !== "" || !gameActive) return;

    this.textContent = currentPlayer;

    checkWinner();

    currentPlayer = currentPlayer === "X" ? "O" : "X";
    statusText.textContent = "Player " + currentPlayer + " Turn";
}

function checkWinner(){

    for(let pattern of winPatterns){

        let a = cells[pattern[0]].textContent;
        let b = cells[pattern[1]].textContent;
        let c = cells[pattern[2]].textContent;

        if(a === "" || b === "" || c === "") continue;

        if(a === b && b === c){

            cells[pattern[0]].classList.add("win");
            cells[pattern[1]].classList.add("win");
            cells[pattern[2]].classList.add("win");

            statusText.textContent = "Player " + a + " Wins 🎉";
            gameActive = false;
            return;
        }
    }
}

function resetGame(){
    cells.forEach(cell => {
        cell.textContent = "";
        cell.classList.remove("win");
    });

    currentPlayer = "X";
    gameActive = true;
    statusText.textContent = "Player X Turn";
}

