const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");
const input = document.getElementById("new-task");
const addTask = document.getElementById("add-task");


window.addEventListener("DOMContentLoaded", () =>{
    input.focus();
});

document.addEventListener("click", () =>{
    input.focus();
});

// Add task to the list
addTask.addEventListener("submit", (event) =>{

    event.preventDefault();
    
    let inputText = input.value;
    let newListItem = document.createElement("li");

    // Create a element for the button and set innerHTML
    // and set the class of the button to taskDone
    let buttonContainer = document.createElement("div");
    let doneTaskBtn = document.createElement("button");
    let deleteBtn = document.createElement("button");

    doneTaskBtn.classList.add("taskDone");
    deleteBtn.classList.add("deleteTask");
    
    buttonContainer.classList.add("btnCont");
    doneTaskBtn.innerHTML="&check;";
    deleteBtn.innerHTML = "X";

    // First apend the buttons to the container, then 
    // the container to the list.
    newListItem.innerText = inputText;
    buttonContainer.appendChild(doneTaskBtn);
    buttonContainer.appendChild (deleteBtn);
    

    newListItem.appendChild(buttonContainer);
    taskList.appendChild(newListItem);
    
    input.value = "";
    input.focus();

});


taskList.addEventListener("click", (event) =>{

    if(event.target.matches(".deleteTask")){
        event.target.closest("li").remove();
    } else if(event.target.matches(".taskDone")){
        event.target.closest("li").classList.toggle("done");
        
    }

    input.focus();
});

