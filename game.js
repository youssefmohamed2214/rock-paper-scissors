let user_choice;
let pc_choice;

let isAutoPlay = false;

let RoundResult = document.querySelector(".RoundResult");
let RoundChoices = document.querySelector(".RoundChoices");
let scoresResult = document.querySelector(".scoresResult");

if(!localStorage.getItem("scores")){
    localStorage.setItem("scores",JSON.stringify({'wins':0,'loses':0,'tie':0}));
}

let scores = JSON.parse(localStorage.getItem("scores"));

scoresResult.innerHTML=`scores: you ${scores.wins}   pc ${scores.loses}  tie  ${scores.tie}`;

function updateScores(getRoundResult){
    if (getRoundResult === "win") {
        scores.wins += 1;
    } else if (getRoundResult === "lose") {
        scores.loses += 1;
    } else if (getRoundResult === "tie."){ // Make sure it matches the return value
        scores.tie += 1;
    }
}

function reset_score(){
    // Optional: Add a confirmation dialog
    // if (!confirm("Are you sure you want to reset the scores?")) {
    //     return;
    // }
    localStorage.removeItem("scores");
    scores = {'wins':0,'loses':0,'tie':0}; // Reset the scores object
    RoundResult.innerHTML = "lets fun i will beats you"; // Reset messages
    RoundChoices.innerHTML = "pick your choice";
    scoresResult.innerHTML=`scores: you ${scores.wins}   pc ${scores.loses}  tie  ${scores.tie}`;
}

function UpdateStorageScores(){
    localStorage.setItem("scores",JSON.stringify(scores));
}

// Game roles using EMOJIS as keys and values
let roles = {
    "🖐️": "✊",  // Paper (🖐️) beats Rock (✊)
    "✊": "✌️",  // Rock (✊) beats Scissors (✌️)
    "✌️": "🖐️"   // Scissors (✌️) beats Paper (🖐️)
};

// Pick PC choice using EMOJIS
function pick_pc_choice(){
    let random = Math.floor(Math.random() * 3);
    // Ensure these match the HTML button values
    let choices = ["✊", "🖐️", "✌️"];
    return choices[random];
}


document.querySelectorAll(".btn_choice").forEach(btn => {
    btn.addEventListener("click", (e) => {
        user_choice = e.target.value;
        pc_choice = pick_pc_choice();
        
        let currentRoundResult = getRoundUserResult();
        updateScores(currentRoundResult);
        UpdateStorageScores();
        output(currentRoundResult);
    });
});

function getRoundUserResult(){
    if (user_choice === pc_choice) {
        return "tie."; // Consistent return value
    }
    // Check if user_choice's winning condition matches pc_choice
    if (roles[user_choice] === pc_choice) {
        return "win";
    } else {
        return "lose";
    }
}

function output(userResult){ // parameter name changed for clarity
    RoundResult.innerHTML = `you ${userResult}`;
    // Add classes for styling based on result
    RoundResult.classList.remove('win', 'lose', 'tie'); // Clear previous result classes
    if (userResult === 'win') RoundResult.classList.add('win');
    else if (userResult === 'lose') RoundResult.classList.add('lose');
    else if (userResult === 'tie.') RoundResult.classList.add('tie');


    RoundChoices.innerHTML = `choice: you <span class="played-emoji">${user_choice}</span> <span class="played-emoji">${pc_choice}</span> pc`;
    scoresResult.innerHTML = `scores: you ${scores.wins}   pc ${scores.loses}  tie  ${scores.tie}`;
}

let intervalID;
function autoplay(){
    if(!isAutoPlay){
        intervalID = setInterval(_=>{
            user_choice = pick_pc_choice();
            pc_choice = pick_pc_choice();
            let currentRoundResult = getRoundUserResult();
            updateScores(currentRoundResult);
            UpdateStorageScores();
            output(currentRoundResult);
        },1000);
        isAutoPlay = true; 
    }else{
        clearInterval(intervalID);
        isAutoPlay = false;
    }
}