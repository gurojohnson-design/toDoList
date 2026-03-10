import "./styles.css";
import { updateList } from "./updateListArr.js";
import { render } from "./createDOM.js";
import { createToDoEvent } from "./createToDoEvent.js";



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


    projects or ways to group the to do items

    download date-fns and figure out how to implement

    figure out how to use localStorage
        going to need to stingify and parse data for this

where to begin...
*/

// DOM stuff will go in here i suppose

