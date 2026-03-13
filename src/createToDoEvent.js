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
};

export function addNewToDoItem(toDoArr) {
    const title = document.getElementById('title').value;
    const dueDate = document.getElementById('dueDate').value;
    const notes = document.getElementById('notes').value;
    const priority = document.getElementById('priority').value;
    const parentFolder = document.getElementById('folder').value

    toDoArr.push(new createToDoEvent(title, dueDate, notes, priority, parentFolder));
}