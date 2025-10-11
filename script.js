const list = document.getElementById("list");
const addTask = document.getElementById("add-task");
const input = document.getElementById("input-text");
const formBtn = document.getElementById("form-btn");
let taskCount = document.getElementById ("task-count");

window.addEventListener("DOMContentLoaded", () => {
    input.focus();

});

// document.addEventListener("click", () =>{
//     input.focus();
// });

let array = [];



addTask.addEventListener("submit", (event) =>{




    event.preventDefault();

    const inputText = input.value;

    const newTask = document.createElement("li");
    
    const buttonBox = document.createElement("div");
    const doneBtn = document.createElement("button");
    const deleteBtn = document.createElement("button");

    buttonBox.classList.add("button-box");
    doneBtn.innerHTML = "&#10004;";
    doneBtn.classList.add("doneBtn");
    deleteBtn.innerHTML = "&#10006;";
    deleteBtn.classList.add("deleteBtn");

    buttonBox.appendChild(deleteBtn);
    buttonBox.appendChild(doneBtn);
    

    newTask.innerText = inputText;
    newTask.appendChild(buttonBox);

    list.appendChild(newTask);

    input.value = "";

    array.push(newTask);
    console.log(array.length);
    taskCount.innerText = array.length;

    input.focus();

});

list.addEventListener("click", (event) =>{
    if(event.target.matches(".deleteBtn")){
        event.target.closest("li").remove();
        array.pop();
        taskCount.innerText = array.length;
        console.log(array.length);
    } else if(event.target.matches(".doneBtn")){
        event.target.closest("li").classList.toggle("done");
    }
});
