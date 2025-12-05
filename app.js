let gameSeq=[];
let userSeq=[];
let started=false;
let level=0;

let btns=['yellow','red','green','orange'];
let h2=document.querySelector("h2");
document.addEventListener("click",function(){
    if(started==false){
        console.log("Game started..");
        started=true;

        levelup();
    }
});

function btnFlash(btn){
    btn.classList.add("flash");
    setTimeout(function(){
        btn.classList.remove("flash");
    },250);
}
function userFlash(btn){
    btn.classList.add("user-flash");
    setTimeout(function(){
        btn.classList.remove("user-flash");
    },250);
}

function levelup(){
    userSeq=[];
    level++;
    h2.innerText=`Level${level}`;

    let randInd=Math.floor(Math.random()*3);
    let randClr=btns[randInd];
    let randbtn=document.querySelector(`.${randClr}`);
    gameSeq.push(randClr);
    btnFlash(randbtn);
}

function checkSeq(idx){
    // console.log("current level is :",level);
    if(gameSeq[idx]==userSeq[idx]){
        if(gameSeq.length==userSeq.length){
            setTimeout(levelup,1000);
        }
    }
    else{
        h2.innerHTML = `Game Over.. <b>${level}</b> <br>Click any where to restart.`;
        document.querySelector("body").style.backgroundColor="red";
        setTimeout(function(){
            document.querySelector("body").style.backgroundColor="white";
        },150);
        setTimeout(resetGame, 1000);
    }

}

function btnpress(){
    let btn=this;
    userFlash(btn);

    let userbtn=btn.getAttribute("id");
    userSeq.push(userbtn);
    console.log(userSeq);
    checkSeq(userSeq.length-1);
}

let allbtns=document.querySelectorAll(".btn");
for(btn of allbtns){
    btn.addEventListener("click",btnpress);
}


function resetGame() {
    started = false;
    gameSeq = [];
    userSeq = [];
    level = 0;
    h2.innerText = "Press any key to start."; // Reset the heading
}