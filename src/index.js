import "./styles.css";
import { render, renderFolder } from "./createDOM.js";
import { addNewToDoItem } from "./createToDoEvent.js";
import { createFolderSubmission, makeNewFolderBtn } from "./createFolders.js";


// title description dueDate notes priority

const toDoList = [];
render(toDoList);

// pull in todo form and add submit event listener
const toDoForm = document.getElementById('toDoForm');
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

const projects = [];
renderFolder(projects);
// add event listener to folder form submission
document.getElementById('folderForm').addEventListener('submit', (event) => {
    event.preventDefault();
    createFolderSubmission(projects);
    // render folder
    renderFolder(projects);
    console.log(projects);
    folderForm.reset();
})

//make the new folder button
makeNewFolderBtn();

//add an event listener to show new folder form
document.getElementById('newFolder').addEventListener('click', () => {
        const formContainer = document.getElementById('folderFormContainer');
        formContainer.style.display='block';
    }
)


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

// make the selected project on to do item form have a value that is equal to its title name and then in the to-do item that value gets put in the object and we use that ID in Groc's formula
/* 

TO DO GOING FORWARD:




to do later:


    figure out how to use localStorage
        going to need to stingify and parse data for this

        i think when the submit button is pressed on the form, pushing it to local storage is going to be a step there.

        going to make a method that pushes it to storage and generates a random id number like the books for the 'key' and then the object being created is the 'value'

        idk why i would need to pull anything from storage, but i should probably write the method for it in the same js file as the push to storage method.

        should also include the delete from local storage method here as well

where to begin...
*/
