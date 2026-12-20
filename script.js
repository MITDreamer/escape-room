const description = document.getElementById("room-description")
const lookBtn = document.getElementById("look-around-the-room")
const takeNoteBtn = document.getElementById("take-note")

lookBtn.addEventListener("click", () => {description.textContent = "You look around the room and see a locked door in the corner. You see a micehole in the wall. Finally, in the other corner of the room, you see a small table with a small note written on it. The note reads... well, the most nonsense you've ever seen. Maybe it could be important later?"})
