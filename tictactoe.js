const cells=document.querySelectorAll(".cells");
const restart=document.getElementById("Restart");
const statusText=document.getElementById("status");
const winConditions=[
    [0,1,2],
    [3,4,5],
    [6,7,8],
    [0,3,6],
    [1,4,7],
    [2,5,8],
    [0,4,8],
    [2,4,6]
];
let options=["","","","","","","","",""];
let currentPlayer="X";
let running=false;

function initializeGame()
{
    cells.forEach(cell=>cell.addEventListener("click",cellClicked));
    restart.addEventListener("click",restartGme);
    statusText.textContent=`${currentPlayer}'s turn`;
    running=true;
}

function cellClicked()
{
    const cellIndex=this.getAttribute("cellIndex");
    if(options[cellIndex]!=""||!running)
        return;
    else{
        updateCell(this,cellIndex);
   }
}

function updateCell(cell,index)
{
    options[index]=currentPlayer;
    const span = cell.querySelector("span");
    span.textContent = currentPlayer;
    span.classList.add(currentPlayer); 
    checkWinner();
}

function changePlayer()
{
    if(currentPlayer=="X")
        currentPlayer="O";
    else
        currentPlayer="X";
    statusText.textContent=`${currentPlayer}'s turn`;
}

function checkWinner()
{
    let roundwon=false;
    for(let i=0;i<winConditions.length;i++)
    {
        const condition=winConditions[i];
        const cellA=options[condition[0]];
        const cellB=options[condition[1]];
        const cellC=options[condition[2]];
        if(cellA=="" ||cellB=="" ||cellC=="")
        {
            continue;
        }
        if(cellA==cellB && cellB==cellC)
        {
            roundwon=true;
            cells[condition[0]].querySelector("span").classList.add("win");
            cells[condition[1]].querySelector("span").classList.add("win");
            cells[condition[2]].querySelector("span").classList.add("win");

            break;
        }
    }
    if(roundwon)
    {
        statusText.textContent=`${currentPlayer} wins!`;
        running=false;
    }
    else if(!options.includes("")){
        statusText.textContent=`DRAW`;
        running=false;
    }
    else
    {
        changePlayer();
    }
}

function restartGme()
{
    currentPlayer="X";
    options=["","","","","","","","",""];
    statusText.textContent=`${currentPlayer}'s turn`;
    cells.forEach(cell=>cell.textContent="");
    running=true;
}
initializeGame();