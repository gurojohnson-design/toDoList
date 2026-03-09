export function render(domTitle, domDueDate, domDescription, domPriority, domIsCompleted) {
    // we're gonna take stuff and make stuff... duh
    // title description duedate notes priority iscompleted
    const domTitle = document.createElement('div');
    domTitle.classList.add('title');
    domTitle.textContent = `${this.title}`

    const domDueDate = document.createElement('div');
    domDueDate.classList.add('domDueDate');
    domDueDate.textContent = `${this.dueDate}`;

    const domDescription = document.createElement('div');
    domDescription.classList.add('domDescription');
    domDescription.textContent = `${this.description}`;

    const domPriority = document.createElement('div');
    domPriority.classList.add('domPriority');
    domPriority.textContent = `${this.priority}`;

    const domIsCompleted = document.createElement('div');
    domIsCompleted.classList.add('domIsCompleted');
    domIsCompleted.textContent = `${isCompleted.input}`;
};