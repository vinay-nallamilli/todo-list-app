
let taskInput=document.querySelector("#taskInput");
let addBtn=document.querySelector("#addBtn");
let taskList=document.querySelector("#taskList");

function addTask(){

    if(taskInput.value.trim()===""){
        return;
    };
    let li=document.createElement("li");

    let checkbox=document.createElement("input");
    checkbox.type="checkbox";
    checkbox.className="checkbox";
    li.append(checkbox);


    let span=document.createElement("span");
    span.textContent=taskInput.value;
    li.append(span);

    taskList.appendChild(li);
    taskInput.value="";
    

    let deleteBtn=document.createElement("button");
    deleteBtn.textContent="Delete";
    deleteBtn.className="delete";
    li.appendChild(deleteBtn);

    
    checkbox.addEventListener("change",()=>{
    li.classList.toggle("done");
    });

    deleteBtn.addEventListener("click",()=>{
        li.remove();
    });
};
addBtn.addEventListener("click",addTask);
taskInput.addEventListener("keydown",(e)=>{
    if(e.key==="Enter"){
        addTask();
    };
    
});

