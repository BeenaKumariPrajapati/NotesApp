
document.addEventListener("DOMContentLoaded", loadNotes);

function addNote() {
  const input = document.getElementById("note-input");
  const noteText = input.value.trim();

  if (noteText === "") return;

  const notes = getNotes();
  notes.push(noteText);
  localStorage.setItem("notes", JSON.stringify(notes));
  input.value = "";
  loadNotes();
}

function loadNotes() {
  const notesContainer = document.getElementById("notes-container");
  notesContainer.innerHTML = "";

  const notes = getNotes();

  notes.forEach((note, index) => {
    const noteEl = document.createElement("div");
    noteEl.className = "note";
    noteEl.innerHTML = `
      ${note}
      <button onclick="deleteNote(${index})">Delete</button>
    `;
    notesContainer.appendChild(noteEl);
  });
}

function deleteNote(index) {
  const notes = getNotes();
  notes.splice(index, 1);
  localStorage.setItem("notes", JSON.stringify(notes));
  loadNotes();
}

function getNotes() {
  return JSON.parse(localStorage.getItem("notes")) || [];
}
