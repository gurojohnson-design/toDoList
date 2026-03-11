// press add button and prompt form of needed info
// then run this and display contents

export class createToDoEvent {
    constructor(title, description, dueDate, notes, priority) {
        this.title = title;
        this.description = description;
        this.dueDate = dueDate;
        this.notes = notes || [];
        this.priority = priority;
        this.isCompleted = false;
        this.idTag = crypto.randomUUID();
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



}