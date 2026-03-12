import { format } from 'date-fns';

export function render(array) {
    document.getElementById('stickStuffHere').textContent = '';

    for (const obj of array) {

        const domFolder = document.createElement('div');
        domFolder.classList.add('parentFolder');
        domFolder.textContent = obj.parentFolder;

        const uuid = document.createElement('div');
        uuid.classList.add('uuid');
        uuid.textContent = obj.idTag;

        const domTitle = document.createElement('div');
        domTitle.classList.add('title');
        domTitle.textContent = obj.title;
        
        const domDueDate = document.createElement('div');
        domDueDate.classList.add('domDueDate');
        const formattedDate = format(obj.dueDate, 'MMMM do, yyyy');
        domDueDate.textContent = formattedDate;

        const domPriority = document.createElement('div');
        domPriority.classList.add('domPriority');
        domPriority.textContent = obj.priority;

        const domIsCompleted = document.createElement('div');
        domIsCompleted.classList.add('domIsCompleted');
        domIsCompleted.textContent = obj.isCompleted;

        const domNotes = document.createElement('div');
        domNotes.classList.add('notes');
        domNotes.textContent = obj.notes;

        const deleteBtn = document.createElement('button');
        deleteBtn.id ='deleteBtn';
        deleteBtn.classList.add('deleteBtn')
        deleteBtn.textContent = 'Remove Item';

        const card = document.createElement('div');
        card.classList.add('card');
        document.getElementById('stickStuffHere').append(card)

        card.append(uuid, domTitle, domDueDate, domPriority, domIsCompleted, domNotes, domFolder, deleteBtn);
    }
};

export function renderFolder(array) {
    document.getElementById('stickStuffHere').textContent = '';

    for (const obj of array) {

        const folderItems = document.createElement('div');
        folderItems.classList.add('folderItems');
        folderItems.textContent = obj.items;

        const uuid = document.createElement('div');
        uuid.classList.add('uuid');
        uuid.textContent = obj.idTag;

        const domTitle = document.createElement('div');
        domTitle.classList.add('title');
        domTitle.textContent = obj.title;

        const deleteBtn = document.createElement('button');
        deleteBtn.classList.add('deleteBtn');
        deleteBtn.id ='deleteBtn';
        deleteBtn.textContent = 'Remove Folder';

        const card = document.createElement('div');
        card.classList.add('card');
        document.getElementById('stickStuffHere').append(card)

        card.append(uuid, domTitle, deleteBtn);
    }
};