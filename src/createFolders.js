class createFolders {
  constructor(title) {
    this.title = title;
    this.items = [];
    this.idTag = crypto.randomUUID();
  };

  
}


export function makeNewFolderBtn() {
    const newFolder = document.createElement('button');
    newFolder.id = 'newFolder';
    newFolder.textContent = 'Create New Folder';
    document.getElementById('sidebarTop').append(newFolder);
}

export function createFolderSubmission(folderArray) {

    const folderTitle = document.getElementById('folderTitle').value;
    folderArray.push(new createFolders(folderTitle));
}
