let activePartial=1
let currentAudio=null;
const slideLeftPositions = ["-5.2%", "0%", "6%", "8%", "17%", "25%", "30%"];
const button = null

function partial_one(){
activePartial = 1;
button = document.getElementById("partial-1");
button.classList.add("active");
}
function partial_two(){
    activePartial=2;
    button = document.getElementById("partial-2");
    button.classList.add("active");
}
function partial_three(){
    activePartial=3;
    button = document.getElementById("partial-3");
    button.classList.add("active");
}
function partial_four(){
    activePartial=4;
    button = document.getElementById("partial-4");
    button.classList.add("active");
}
function partial_five(){
    activePartial=5;
    button = document.getElementById("partial-5");
    button.classList.add("active");
}

let slider = document.getElementById("position-slider");
let sliderPosition = Number(slider.value);
let tromboneSlide = document.getElementById("trombone-slide");

slider.addEventListener("input", ()=>{
    sliderPosition = Number(slider.value);

    let positionDisplay = document.getElementById("position-value");
    positionDisplay.textContent = sliderPosition;
    tromboneSlide.style.left = slideLeftPositions[sliderPosition - 1];

});

const audioFiles = [
    // Partial 1 (Positions 1 to 7)
    ["Bb2.m4a", "A2.m4a", "Ab2.m4a", "G2.m4a", "Gb(2).m4a", "F2.m4a", "E2.m4a"],
    // Partial 2 (Positions 1 to 7)
    ["F3 copy.m4a", "E3.m4a", "Eb3.m4a", "D3.m4a", "Db(3).m4a", "C3.m4a", "B2.m4a"],
    // Partial 3 (Positions 1 to 7)
    ["Bb3.m4a", "A3.m4a", "Ab3.m4a", "G3.m4a", "Gb(3).m4a", "F(3)(P6).m4a", "E3(P7).m4a"],
    // Partial 4 (Positions 1 to 7)
    ["D4.m4a", "Db4.m4a", "C4.m4a", "B3.m4a", "Bb(3)(P5).m4a", "A(3)(P6).m4a", "Ab3(P7).m4a"],
    // Partial 5 (Positions 1 to 7)
    ["F4.m4a", "E4.m4a", "Eb4.m4a", "D4(P4).m4a", "Db(4)(P5).m4a", "C(4)(P6).m4a", "B3(P7).m4a"]
];



function playSound(){
    currentAudio=audioFiles[activePartial-1][sliderPosition-1];
    playingAudio = new Audio(currentAudio);
    playingAudio.play();
}