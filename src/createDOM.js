export function render(obj) {

    const domTitle = document.createElement('div');
    domTitle.classList.add('title');
    domTitle.textContent = `${obj.title}`;
    
    const domDueDate = document.createElement('div');
    domDueDate.classList.add('domDueDate');
    domDueDate.textContent = `${obj.dueDate}`;

    const domDescription = document.createElement('div');
    domDescription.classList.add('domDescription');
    domDescription.textContent = `${obj.description}`;

    const domPriority = document.createElement('div');
    domPriority.classList.add('domPriority');
    domPriority.textContent = `${obj.priority}`;

    const domIsCompleted = document.createElement('div');
    domIsCompleted.classList.add('domIsCompleted');
    domIsCompleted.textContent = `${obj.isCompleted}`;

    const container = document.createElement('div');
    container.classList.add('list');
    
    document.body.append(container);

    container.append(domTitle, domDueDate, domDescription, domPriority, domIsCompleted);
};
