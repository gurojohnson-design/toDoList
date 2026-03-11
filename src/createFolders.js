import { createToDoEvent } from "./createToDoEvent.js";

export class createProject {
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

  // Serialization for storage
  toJSON() {
    return {
      name: this.name,
      description: this.description,
      creationDate: this.creationDate.toISOString(),
      id: this.id,
      items: this.items.map(item => item.toJSON()) // Assuming TodoItem has toJSON()
    };
  }

  // Static method to create from JSON (for loading saved data)
  static fromJSON(data) {
    const project = new Project(data.name, data.description, new Date(data.creationDate));
    project.id = data.id;
    project.items = data.items.map(itemData => TodoItem.fromJSON(itemData)); // Add fromJSON to TodoItem
    return project;
  }
}