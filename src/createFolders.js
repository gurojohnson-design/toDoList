import { createToDoEvent } from "./createToDoEvent.js";

export class createFolders {
  constructor(title) {
    this.title = title;
    this.items = [];
    this.id = crypto.randomUUID();
  }

  // Method to add a TodoEvent
  addItem(toDoEvent) {
    if (!(toDoEvent instanceof createToDoEvent)) {
      throw new Error('Must be a TodoItem instance');
    }
    this.items.push(toDoEvent);
    this.sortByDueDate();
  }

  // Method to remove a TodoEvent by reference or ID
  removeItem(todoItem) {
    const index = this.items.findIndex(item => item === todoItem || item.id === todoItem.id);
    if (index !== -1) {
      this.items.splice(index, 1);
      return true;
    }
    return false;
  }

  sortByDueDate(ascending = true) {
    this.items.sort((a, b) => {
      const compare = a.dueDate.getTime() - b.dueDate.getTime();
      return ascending ? compare : -compare;
    });
  }

}