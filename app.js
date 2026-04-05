let boxes = document.querySelectorAll(".box");
let btn = document.querySelector("#reset");
let newgame = document.querySelector("#newgame");
let winnerbtb = document.querySelector(".winnerbtn");
let resultbtn = document.querySelector("#win");
let turno = true; 

const winingcombos = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

const resetf=()=>{
    turno=true;
     embox();
     winnerbtb.classList.add("hide");
    

}
boxes.forEach((box) => {
    box.addEventListener("click", () => {
        if (turno === true) {
            box.innerHTML = "O";
            turno = false;
        }
        else {
            box.innerHTML = "X";
            turno = true;
        }
        box.disabled = true;

        winnerp();
    });
});

const disbox=() =>{
    for(let box of boxes){
        box.disabled=true;
    }

}
const embox=() =>{
    for(let box of boxes){
        box.disabled=false;
        box.innerText="";
    }

}

const winnerbtk = (winner) => {
    resultbtn.innerText = `winner is ${winner}`; 
    winnerbtb.classList.remove("hide");
    disbox();
};



const winnerp = () => {
    for (let item of winingcombos) {
        let box1 = boxes[item[0]].innerHTML;
        let box2 = boxes[item[1]].innerHTML;
        let box3 = boxes[item[2]].innerHTML;
        if (box1 !== "" && box2 !== "" && box3 !== "") {
            if (box1 === box2 && box2 === box3) {
                winnerbtk(box1);

            }
        }
    }
}
newgame.addEventListener("click",resetf);
btn.addEventListener("click",resetf);