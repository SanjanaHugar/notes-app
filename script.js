let notes = [];

// Login Function
function login() {
  let username = document.getElementById("username").value;

  if (username === "") {
    alert("Please enter username");
    return;
  }

  document.getElementById("loginPage").style.display = "none";
  document.getElementById("notesApp").style.display = "block";

  document.getElementById("userDisplay").innerText = username;
}

// Add Note
function addNote() {
  let title = document.getElementById("noteTitle").value;
  let content = document.getElementById("noteContent").value;

  if (title === "" || content === "") {
    alert("Please fill all fields");
    return;
  }

  let note = {
    id: Date.now(),
    title: title,
    content: content
  };

  notes.push(note);

  displayNotes();

  document.getElementById("noteTitle").value = "";
  document.getElementById("noteContent").value = "";
}

// Display Notes
function displayNotes(filteredNotes = notes) {
  let container = document.getElementById("notesContainer");

  container.innerHTML = "";

  filteredNotes.forEach(note => {
    container.innerHTML += `
      <div class="note">
        <h3>${note.title}</h3>
        <p>${note.content}</p>

        <button class="edit-btn" onclick="editNote(${note.id})">
          Edit
        </button>

        <button class="delete-btn" onclick="deleteNote(${note.id})">
          Delete
        </button>
      </div>
    `;
  });
}

// Delete Note
function deleteNote(id) {
  notes = notes.filter(note => note.id !== id);
  displayNotes();
}

// Edit Note
function editNote(id) {
  let note = notes.find(note => note.id === id);

  let newTitle = prompt("Edit Title", note.title);
  let newContent = prompt("Edit Content", note.content);

  if (newTitle !== null && newContent !== null) {
    note.title = newTitle;
    note.content = newContent;

    displayNotes();
  }
}

// Search Notes
function searchNotes() {
  let keyword = document.getElementById("searchInput").value.toLowerCase();

  let filtered = notes.filter(note =>
    note.title.toLowerCase().includes(keyword) ||
    note.content.toLowerCase().includes(keyword)
  );

  displayNotes(filtered);
}