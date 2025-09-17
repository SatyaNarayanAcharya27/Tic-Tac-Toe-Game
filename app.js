let boxes=document.querySelectorAll(".box");
let resetButton = document.querySelector(".resetbtn");
let newgameButton= document.querySelector(".newgamebtn");
let container = document.querySelector(".msg-container");
let message = document.querySelector(".msg");
// in tic tac toe we have two players Player1 and Player2

let turn=true;
// to win the game there are some condition which must be satisfied
const winpatterns=[
    // for the rows
    [0,1,2],
    [3,4,5],
    [6,7,8],
    // for the columns
    [0,3,6],
    [1,4,7],
    [2,5,8],
    // for the diagonals
    [0,4,8],
    [2,4,6]
]

boxes.forEach((box)=> {
    box.addEventListener("click",() =>{
        if(turn){ //this is the turn of player 2 who is sign is O
            box.innerText="O";
            // after inserting setting the turn for the other player
            turn=false;
        }
        else{//this is the turn of player 1 whose sign is X
            box.innerText="X";
            // after inserting ,setting the player for the opposite player
            turn=true;
        }
        box.disabled=true;
        // checking whether we get winner after each move
        check_winner();
    })
})

// before showing the name of the winner we must have to disable all the buttons of the game so that it doesnot affect the result of the game
const disable_buttons=()=>{
    for(let box of boxes){
        box.disabled=true;
    }
}

// method for enabling the buttons
const enable_buttons=()=>{
    for(let box of boxes){
        box.disabled=false;
        // in order to remove the previous gameplay from the boxes we have to reset the innerText in to empty
        box.innerText="";
    }
}

// method for showing the winner
const show_winner=(winner) =>{
    message.innerText=`Congratulations,the winner is ${winner}`;
    container.classList.remove("hide");
    disable_buttons();
};

// method for checking winners
const check_winner=() => {
    for(let pattern of winpatterns){
        let pos1val=boxes[pattern[0]].innerText;
        let pos2val=boxes[pattern[1]].innerText;
        let pos3val=boxes[pattern[2]].innerText;
        if(pos1val != "" && pos2val != "" && pos3val !=""){
        if(pos1val===pos2val && pos2val===pos3val){
            show_winner(pos1val);
            }
        }
    }
};

// method for resetting the game
const reset_game=()=>{
    turn=true;
    enable_buttons(); //to enable the buttons that are disabled once
    container.classList.add("hide");
}

newgameButton.addEventListener("click",reset_game);
resetButton.addEventListener("click",reset_game);