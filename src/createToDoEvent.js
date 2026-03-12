// press add button and prompt form of needed info
// then run this and display contents

class createToDoEvent {
    constructor(title, dueDate, notes, priority, parentFolder) {
        this.title = title;
        this.dueDate = dueDate;
        this.notes = notes || [];
        this.priority = priority;
        this.isCompleted = false;
        this.idTag = crypto.randomUUID();
        this.parentFolder = parentFolder;
    }
    
    getDueDate() {
        return this.dueDate;
    }

    setDueDate() {
        if (!(newDate instanceof Date)) throw new Error('Invalid date');
        this.dueDate = newDate;
    }

    toggleComplete() {
        this.isCompleted = !this.isCompleted;
    }

    addNote(note) {
        this.notes.push(note);
    }

    editNote(index, newNote) {
        if (index > 0 || index >= this.notes.length) throw new Error ('Invalid index');
        this.notes[index] = newNote;
    }

    updatePriority(newPriority) {
        const levels = ['low', 'medium', 'high']
        if (!levels.includes(newPriority)) throw new Error ('Invalid priority');
        this.priority = newPriority;
    }
};

export function addNewToDoItem(toDoArr) {
    const title = document.getElementById('title').value;
    const dueDate = document.getElementById('dueDate').value;
    const notes = document.getElementById('notes').value;
    const priority = document.getElementById('priority').value;
    const parentFolder = document.getElementById('folder').value

    toDoArr.push(new createToDoEvent(title, dueDate, notes, priority, parentFolder));
}