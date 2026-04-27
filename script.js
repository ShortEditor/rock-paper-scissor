let userScore=0;
let compScore=0;
let choices=document.querySelectorAll(".choice");
let result=document.querySelector("#msg");

const genCompChoice=()=>{
    const options=["rock","paper","scissor"]
    const rndIdx=Math.floor(Math.random()*3);
    return options[rndIdx];
}

const playGame=(chs)=>{
    console.log("User choice is",chs);
    let compOpt=genCompChoice();
    console.log(`Computer Choice is: ${compOpt}`);
    if(chs===compOpt){
        result.innerText="Draw";
    }
    else if(chs==="rock"&&compOpt==="scissor"){
        result.innerText="You Win";
        userScore++;
    }
    else if(chs==="paper"&&compOpt==="rock"){
        result.innerText="You Win";
        userScore++;
    }
    else if(chs==="scissor"&&compOpt==="paper"){
        result.innerText="You Win";
        userScore++;
    }  
    else{
        result.innerText="You Lose";
        compScore++;
    } 
    document.getElementById("user-score").innerText=userScore;
    document.getElementById("comp-score").innerText=compScore;

}

choices.forEach((choice)=>{
    const chs=choice.getAttribute("id");
    // console.log(chs);
    choice.addEventListener("click",()=>{
        
        playGame(chs);
    })
});