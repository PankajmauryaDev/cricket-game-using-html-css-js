let cur_score = 0;
const runs = document.querySelectorAll(".run");
const user_score = document.querySelector("#user-score");

const Display_msg = document.querySelector(".msg");

// run count
const runMap = {
  single: 1,
  double: 2,
  thriple: 3,
  four: 4,
  six: 6
};

// get Target from computer.
const getTarget = () =>{
    const a = Math.floor(Math.random()*51);
    return a;
}
const Target = getTarget();

// Display target on screen.
const Target_score = document.querySelector("#target-score");
Target_score.innerText = Target;

// per boll track.
const getwkt = () =>{
    const opt = ["single","double","thriple","four","six"];
    const idx = Math.floor(Math.random()*5);
    return opt[idx];
}

// main logic 
const playground = (shot_run)=>{
    console.log("your run : ",shot_run);

    const comChoise = getwkt();
    console.log("computer choise : ",comChoise);

    if(cur_score <= Target){

        if(shot_run === comChoise){
            console.log("out ! gave over");
            Display_msg.style.backgroundColor = " red";
            cur_score = 0;
            return;
        }else{
            console.log("Not out");
            cur_score += runMap[shot_run];
            user_score.innerText = cur_score;
            Display_msg.style.backgroundColor = "green";
            Display_msg.innerText = `${shot_run} run added in your score`;
            
        }

        console.log(cur_score);

    }else{
        console.log("you won the match");
        cur_score += runMap[shot_run];
        console.log("Current Score: ",cur_score);
        console.log("Target : ",Target);

    }
}

runs.forEach( (run) => {
    run.addEventListener("click",() => {
       const shot_run = run.getAttribute("id");
    //    console.log(shot_run);
        // console.log(Target);
        playground(shot_run);
    })
})