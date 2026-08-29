const inpTask = document.querySelector("#inpTask");
const btnAdd = document.querySelector("#btnAdd");
const listContainer = document.querySelector(".listContainer");

let addTask=()=>{
    if(inpTask.value==''){
        alert('You must write something');
    }else{
        let li = document.createElement('li');
        li.innerHTML = inpTask.value;
        listContainer.appendChild(li);
        let span = document.createElement('span');
        span.innerHTML='\u00d7';
        li.appendChild(span);
    }
    inpTask.value='';
    saveData();
}
listContainer.addEventListener('click' , function(e){
    if(e.target.tagName == "LI"){
        e.target.classList.toggle("checked");
        saveData()
    }
    else if(e.target.tagName == "SPAN"){
        e.target.parentElement.remove();
        saveData()
    }
})
function saveData(){
    localStorage.setItem("data" , listContainer.innerHTML);
}
function showTask(){
    listContainer.innerHTML = localStorage.getItem("data");
}
btnAdd.addEventListener('click' , function(){
    addTask();
})
showTask()