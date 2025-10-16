const input = document.getElementById("input");
const button = document.getElementById("button");
const todolist = document.getElementById("list");

let inputvalue = "";
let data = [];

function addTodo(task){
     const newTodo = {
          id : data.length + 1,
          task : task
     }
     data.push(newTodo);
     renderTodo();

     input.value = "";
}
 function renderTodo(){
     todolist.innerHTML = "";
     data.map((todo) =>{
          const ptag = document.createElement("p");

          ptag.innerText = `${todo.id} : ${todo.task}`;
          todolist.appendChild(ptag)
     })
 }

input.addEventListener("change", (e) => {
     inputvalue = e.target.value;
});
button.addEventListener("click", (e) => {
     addTodo(inputvalue);
})