let power = 100;
let powerDrain = 0.1;
let animatronicHere = false;

const leftDoor = document.getElementById("leftDoor");
const rightDoor = document.getElementById("rightDoor");
const cameraBtn = document.getElementById("cameraBtn");
const powerDisplay = document.getElementById("power");
const cameraView = document.getElementById("cameraView");
const jumpscare = document.getElementById("jumpscare");

leftDoor.addEventListener("click", () => toggleDoor("left"));
rightDoor.addEventListener("click", () => toggleDoor("right"));
cameraBtn.addEventListener("click", toggleCamera);

function toggleDoor(side) {
  console.log(side + " door toggled");
  power -= 5;
  updatePower();
}

function toggleCamera() {
  cameraView.style.display = cameraView.style.display === "none" ? "block" : "none";
  power -= 2;
  updatePower();
}

function updatePower() {
  if(power <= 0) {
    alert("Power out! Animatronics get you!");
    resetGame();
  }
  powerDisplay.textContent = "Power: " + Math.floor(power) + "%";
}

function resetGame() {
  power = 100;
  powerDisplay.textContent = "Power: 100%";
}

// Animatronic random jumpscare
setInterval(() => {
  if(Math.random() < 0.05) { // 5% chance every 2 sec
    jumpscare.play();
    alert("JUMPSCARE! Game Over!");
    resetGame();
  }
}, 2000);
