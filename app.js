let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#resetbtn");

let msg = document.querySelector("#msg");
let  container = document.querySelector(".msg-container");
let newgame = document.querySelector("#newgamebtn");
let turnO  = true ; 

const winPatterns = [
    [0,1,2],
    [0,3,6],
    [0,4,8],
    [1,4,7],
    [2,5,8],
    [2,4,6],
    [3,4,5],
    [6,7,8],
]


const resetGame = ()=>{
    turnO =true;
    showdEnabled();
    container.classList.add("hide");
}

boxes.forEach ((box) => {
  box.addEventListener("click", ()=>{ 

     console.log("click by box") 
    // box.innerText = "abcd"
     if(turnO){   //// turn O 
        box.innerText = "O";
        turnO = false;

     }else{ ////////////  turn X

        box.innerText = "X"
        turnO = true;
     } 
      box.disabled = true;

      checkwinner();
      
    })
    
})



  let showdisabled = () =>{
      for (let box1 of boxes) {
          box1.disabled = true;
      }
  }
      


  let showdEnabled = () =>{
      for (let box1 of boxes) {
          box1.disabled = false;
          box1.innerText = ""
      }
  }
      

   let showwinner = (winner)=>{
     msg.innerText = `Congratulation winner is player ${winner}`;
     container.classList.remove("hide");
     showdisabled();
    
   }


let checkwinner = ()=>{
    
    for (let pattern of winPatterns) {
       
     let posval1 = boxes[pattern[0]].innerText;
      let posval2 =  boxes[pattern[1]].innerText;
      let posval3 = boxes[pattern[2]].innerText;
      
      if(posval1 != "" && posval2 != "" && posval3 != ""){
          
          if( posval1 === posval2 && posval2 === posval3 ){ 
              
              console.log("winner");

              showwinner(posval1)
            }
        }
    }

};


newgame.addEventListener("click",resetGame);
resetbtn.addEventListener("click",resetGame);