function addTask(){

    const input=document.getElementById("taskInput");
    const task=input.value.trim();

    if(task===""){
        alert("Please enter a task.");
        return;
    }

    const li=document.createElement("li");

    const span=document.createElement("span");
    span.textContent=task;

    span.onclick=function(){
        span.classList.toggle("completed");
    };

    const del=document.createElement("button");
    del.textContent="Delete";
    del.className="delete-btn";

    del.onclick=function(){
        li.remove();
    };

    li.appendChild(span);
    li.appendChild(del);

    document.getElementById("taskList").appendChild(li);

    input.value="";
}