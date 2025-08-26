//  let newq =document.querySelector(".new");
//  newq.addEventListener("click",()=>{
//      console.log("hello");
// });
// let boxes=document.querySelector(".box");
// boxes.addEventListener("click",()=>{
//     console.log("hello");
//  });
let boxes = document.querySelectorAll(".box");
let reset = document.querySelector(".reset-btn");
let newBtn = document.querySelector(".new-btn");
let msgConainer=document.querySelector(".msg-conainer");
let msg=document.querySelector("#msg");



let turn0 = true;
let winPatterns = [
  [0, 1, 2],
  [0, 4, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [2, 4, 6],
  [6, 7, 8],
  [3, 4, 5],
];
const restGame =()=>{
  let turn0 = true;
  enable();
  msgConainer.classList.add("hide");

}
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    console.log("botton was clicked");
    if (turn0) {
      // console.log("0");
      box.innerText = "O";
      turn0 = false;
    } else {
      box.innerText = "X";
      turn0 = true;
    }
    box.disabled = true;
    checkWiner();
  });
});
const disable=()=>{
  for(box of boxes){
    box.disabled=true;
  }
 
};
const enable=()=>{
  for(box of boxes){
    box.disabled=false;
    box.innerText="";
  }

};

const showiner=(winner)=>{
  msg.innerText=`Congratulation, Winner is ${winner}`;
  msgConainer.classList.remove("hide");
  disable();

}
const checkWiner = () => {
  for (let pattern of winPatterns) {
    // console.log(pattern);
    // console.log(pattern[0],pattern[1], pattern[2]);
    let pos1val = boxes[pattern[0]].innerText;
    let pos2val = boxes[pattern[1]].innerText;
    let pos3val = boxes[pattern[2]].innerText;
    // console.log(box.pattern[0],box.pattern[1] , box.pattern[2]);
    if (pos1val != "" && pos2val != "" && pos3val != "") {
      if (pos1val === pos2val && pos2val === pos3val && pos3val === pos1val) {
        console.log("winner",pos1val);
        showiner(pos1val);

      }
    }
  }

};
reset.addEventListener("click",restGame);
newBtn.addEventListener("click",restGame);
