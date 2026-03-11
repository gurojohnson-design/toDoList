import "./styles.css";
import { updateList } from "./updateListArr.js";
import { render } from "./createDOM.js";
import { createToDoEvent } from "./createToDoEvent.js";
import { createFolders } from "./createFolders.js";


// title description dueDate notes priority

let today = Date();
const sampleEvent = new createToDoEvent('Dishes', 'I need to do the dishes', today, 'I have lots of notes about this', 'high');

console.log(sampleEvent);
render(sampleEvent);
const toDoList = [];
updateList(sampleEvent, toDoList);
console.log(toDoList);

// create new todo item, push to array, for (const item of toDoList) {toDoList.forEach(render())}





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

    make form for new items and make form for new folders



to do later:


    figure out how to use localStorage
        going to need to stingify and parse data for this

        i think when the submit button is pressed on the form, pushing it to local storage is going to be a step there.

        going to make a method that pushes it to storage and generates a random id number like the books for the 'key' and then the object being created is the 'value'

        idk why i would need to pull anything from storage, but i should probably write the method for it in the same js file as the push to storage method.

        should also include the delete from local storage method here as well

where to begin...
*/
