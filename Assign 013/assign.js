
let addTaskBtn=document.getElementById("add_Task");
addTaskBtn.addEventListener("click",addTask);
let userTask= document.getElementById("userInput");
function addTask(){
  if(userTask.value == ""){
      return alert("Please enter the task");
  }
  let newTask = document.createElement("div");
  newTask.setAttribute("class","new_Task");

  let newInput = document.createElement("input");
  newInput.setAttribute("class","task");
  newInput.setAttribute("readonly","true");
  newInput.value = userTask.value;

  let option = document.createElement("div");
  option.setAttribute("class","options");

  let editBtn = document.createElement("button");
  editBtn.setAttribute("class","editBtn");
  editBtn.innerText = "edit";

  editBtn.addEventListener("click",function(){
    newInput.classList.toggle("currentEdit");
    editBtn.classList.toggle("editOk");
    newInput.toggleAttribute("readonly");
    if (editBtn.innerText === "edit") {
      editBtn.innerText = "Ok";
  } else {
    editBtn.innerText = "edit";
  }
    // newInput.setAttribute("class","currentEdit");
    // newInput.removeAttribute("readonly","true");
  })

  let deleteBtn = document.createElement("button");
  deleteBtn.setAttribute("class","deleteBtn");
  deleteBtn.innerText = "delete";

  deleteBtn.addEventListener("click", function() {
  newTask.remove(); 
    });
  

  newTask.appendChild(newInput);
  newTask.appendChild(option);
  option.appendChild(editBtn);
  option.appendChild(deleteBtn);

  document.getElementById("tasks").appendChild(newTask);


};



function deleteTask(){

}

