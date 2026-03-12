// create folders just how you created events. have it run once with the "default folder" then set it up to run more

export function makeNewFolderBtn() {
    const newFolder = document.createElement('button');
    newFolder.id = 'newFolder';
    newFolder.textContent = 'Create New Folder';
    document.getElementById('stickStuffHere').append(newFolder);
}
// recreate the to do item creation steps for the folders 

export function createFolderSubmission(folderArray) {

    const folderTitle = document.getElementById('folderTitle').value;
    folderArray.push(new createFolders(folderTitle));
}

// event listener is going to open a new form asking for the title of the folder being created. plug the title into the folder class maker, push the folder object to an array of folders, then somehow be selectable to push to do items to the array of items inside of the folder object. print ze money



export class createFolders {
  constructor(title) {
    this.title = title;
    this.items = [];
    this.idTag = crypto.randomUUID();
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
    const index = this.items.findIndex(item => item === todoItem || item.idTag === todoItem.idTag);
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