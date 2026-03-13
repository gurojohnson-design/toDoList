import "./styles.css";
import { render, renderFolder } from "./createDOM.js";
import { addNewToDoItem } from "./createToDoEvent.js";
import { createFolderSubmission, makeNewFolderBtn } from "./createFolders.js";


// make to do item arr 

const toDoList = [];


// make array for projects 
const projects = [];


//make the newFolderBtn
makeNewFolderBtn();


// pull in todo form and add submit event listener
const toDoForm = document.getElementById('toDoSubmitBtn');
toDoForm.addEventListener('submit', (event) => {
    // prevent refresh
    event.preventDefault();
    // create new to do item and push to array
    addNewToDoItem(toDoList);
    // render the array
    render(toDoList);

    console.log(toDoList);
    toDoForm.reset();
});


// display each form

document.getElementById('newToDo').addEventListener('click', () => {
    document.getElementById('toDoFormContainer').style.display = 'block';
});


document.getElementById('toDoDone').addEventListener('click', () => {
    document.getElementById('toDoFormContainer').style.display = 'none';
})


document.getElementById('newFolder').addEventListener('click', () => {
    document.getElementById('folderFormContainer').style.display = 'block';
});


document.getElementById('folderDone').addEventListener('click', () => {
    document.getElementById('folderFormContainer').style.display = 'none';
});

// add click listener for any folders to set this.items to display in content

document.body.addEventListener('click', (event) => {
    if (event.target.classList.contains('card' && 'folder')) {
        render(this.items);
    };
})




// add event listener to folder form submission
document.getElementById('folderForm').addEventListener('submit', (event) => {
    event.preventDefault();
    createFolderSubmission(projects);
    // render folder
    renderFolder(projects);
    console.log(projects);
    document.getElementById('folderForm').reset();
})




// COME BACK TO THIS
// get all the delete buttons to work
document.body.addEventListener('click', (event) => {
    if (event.target.classList.contains('deleteBtn')) {

        const card = event.target.closest('.card');

        const cardParentFolder = event.target.closest('.card').querySelector('.parentFolder');

        const projectTitle = cardParentFolder ? cardParentFolder.textContent : null;

        const project = projects.find(p => p.title === projectTitle);

        const cardIdElement = event.target.closest('.card').querySelector('.uuid');

        
        const objIndex = Array.findIndex(item => item.id === objId);
        if (objIndex !== -1) {
            Array.splice(objIndex, 1);
            const deletedObj = event.target.closest('.card');
            deletedObj.remove();
        }
    }
})






/* 

TO DO GOING FORWARD:

need to fix the delete button functions to just delete the things they created and the array that their on. might need to go into the render functinos and set the delete buttons apart from each other.

need to make it so that folders are clickable and that they cause content to be wiped and then populated with their own array of items. and then when a new item is added its added to the active folder


to do later:


    figure out how to use localStorage
        going to need to stingify and parse data for this

        i think when the submit button is pressed on the form, pushing it to local storage is going to be a step there.

        going to make a method that pushes it to storage and generates a random id number like the books for the 'key' and then the object being created is the 'value'

        idk why i would need to pull anything from storage, but i should probably write the method for it in the same js file as the push to storage method.

        should also include the delete from local storage method here as well

where to begin...
*/
