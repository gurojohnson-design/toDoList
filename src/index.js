import "./styles.css";
import { render } from "./createDOM.js";
import { addNewToDoItem } from "./createToDoEvent.js";
import { createFolders } from "./createFolders.js";


// title description dueDate notes priority

const toDoList = [];
render(toDoList);
// create new todo item, push to array, for (const item of toDoList) {toDoList.forEach(render())}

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



/* 
making a to do list
needs to have
    title
    description
    dueDate
    priority level
    notes section
    delete button


TO DO GOING FORWARD:

    figure out how to make submit button send info to JS to create a new to do item


when submit is clicked we can createToDoEvent() - have that object pushed to an array - 




to do later:


    figure out how to use localStorage
        going to need to stingify and parse data for this

        i think when the submit button is pressed on the form, pushing it to local storage is going to be a step there.

        going to make a method that pushes it to storage and generates a random id number like the books for the 'key' and then the object being created is the 'value'

        idk why i would need to pull anything from storage, but i should probably write the method for it in the same js file as the push to storage method.

        should also include the delete from local storage method here as well

where to begin...
*/
