const description = document.getElementById("room-description")
const lookBtn = document.getElementById("look-around-the-room")
lookBtn.addEventListener("click", () => {description.textContent = "You are on the floor, not sure where you are. You do remember being in the complete opposite of the place... well, who knows how long ago."})
