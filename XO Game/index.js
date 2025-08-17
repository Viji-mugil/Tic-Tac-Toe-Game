const cell= document.querySelectorAll(".cell");
const statusText=document.querySelector(".statusText");
const restart=document.querySelector(".restart");
const winConditions=[
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 4, 8],
    [2, 4, 6],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8]
]

let options=["","","","","","","","",""];
let player="X";                                                      
let running=false;
initGame();

function initGame(){
cell.forEach(cells => cells.addEventListener("click",cellClick));
 statusText.textContent= player+ "'s turn";
 restart.addEventListener("click", restartGame);
 running=true;
}

function cellClick(){

const cellIndex=this.getAttribute("cellIndex");
if(options[cellIndex]!="" || !running){
    return;
}
updateCell(this, cellIndex);
checkWinner();
}

function updateCell(cell, cellIndex){
options[cellIndex]=player;
cell.textContent=player;
}

function changePlayer(){
player=(player=="X")?"O":"X";
 statusText.textContent= "Status: " +player+ "'s turn";
}

function checkWinner(){
let won=false;
for(let i=0 ; i<winConditions.length ; i++){
    const conditions=winConditions[i];
    const cellA=options[conditions[0]];
    const cellB=options[conditions[1]];
    const cellC=options[conditions[2]];

    if(cellA==""||cellB==""||cellC=="" ){
        continue;
    }
    if(cellA==cellB && cellB==cellC){
        won=true;
        break;
    }
}
    if(won){
        statusText.textContent= player+ " wins";
        running=false;
    }
    else if(!options.includes("")){
        statusText.textContent="Draw! ";
        running=false;

    }
    else{
        changePlayer();
    }
}


function restartGame(){
player="X";
options=["","","","","","","","",""];
statusText.textContent= player+ "'s turn";
cell.forEach(cells => cells.textContent="");
running="true";
}