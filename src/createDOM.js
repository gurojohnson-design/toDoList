import { format } from 'date-fns';

export function render(array) {
    document.getElementById('stickStuffHere').textContent = '';

    for (const obj of array) {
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
        deleteBtn.textContent = 'Remove Item';

        const card = document.createElement('div');
        card.classList.add('card');
        document.getElementById('stickStuffHere').append(card)

        card.append(domTitle, domDueDate, domPriority, domIsCompleted, domNotes, deleteBtn);
    }
};