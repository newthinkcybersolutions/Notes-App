let notes = loadNotes();

// Add notes
function addNote() {
    let title = document.getElementById('title');
    let content = document.getElementById('content');

    // empty check
    if (title.value === '' || content.value === '') {
        alert('Fill All Fields...');
        return;
    }

    // create object
    let noteObject = {
        title: title.value,
        content: content.value
    }

    // insert data in array
    notes.push(noteObject);
    saveNotes();

    // form field set empty
    title.value = '';
    content.value = '';

    displayNotes();
}

//display Notes
function displayNotes() {
    loadNotes();

    let container = document.getElementById('notesContainer');
    container.innerHTML = '';

    if (notes.length > 0) {
        notes.forEach((note, index) => {
            let card = document.createElement('div');
            card.classList.add('card');
            card.style.width = '30%';
            card.innerHTML = `
            <h1>${note.title}</h1>
            <p>${note.content}</p>
            <button onclick='deleteNotes(${index})' class='btn btn-primary'>Delete</button>
            `;
            container.appendChild(card);
        });
    } else {
        let card = document.createElement('div');
        card.innerHTML = "<h2>Notes not found!</h2>"
        container.appendChild(card);
    }
}

// delete notes
function deleteNotes(index) {
    notes.splice(index, 1);
    saveNotes();
    displayNotes();
}

// save in local storage
function saveNotes() {
    localStorage.setItem('Notes', JSON.stringify(notes));
}

// load data from local storage
function loadNotes() {
    return JSON.parse(localStorage.getItem('Notes')) || [];
}

// refresh load data
window.onload = displayNotes();