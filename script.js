const inputbox = document.getElementById("inputbox");
const addbtn = document.getElementById("addbt");
const items = document.getElementById("items");

let edittodo = null;

//create todo element
const createtodoelement = (todo) => {
  const li = document.createElement("li");
  li.dataset.id = todo.id;
  const p = document.createElement("p");
  p.textContent = todo.text;
  li.appendChild(p);

  const editbtn = document.createElement("button");
  editbtn.innerText = "edit";
  editbtn.classList.add("btn", "editbtn");
  li.appendChild(editbtn);

  const deletebtn = document.createElement("button");
  deletebtn.innerText = "remove";
  deletebtn.classList.add("btn", "deletebtn");
  li.appendChild(deletebtn);

  return li;
};

//add todo
const addtodo = () => {
  const inputtext = inputbox.value.trim();
  if (inputtext.length <= 0) {
    alert("this box cant be empty");
    return;
  }
  if (addbtn.textContent == "edit") {
    const id = Number(edittodo.dataset.id);
    updatelocalstorage(id, inputtext);

    edittodo.querySelector("p").textContent = inputtext;

    addbtn.textContent = "add";
    inputbox.value = "";
    edittodo = null;
    return;
  }
  const todo = {
    id: Date.now(),
    text: inputtext,
  };

  const li = createtodoelement(todo);
  items.appendChild(li);
  savelocaltodo(todo);
  inputbox.value = "";
};

//save to local
const savelocaltodo = (todo) => {
  let todos = localStorage.getItem("todos")
    ? JSON.parse(localStorage.getItem("todos"))
    : [];

  todos.push(todo);
  localStorage.setItem("todos", JSON.stringify(todos));
};
// get data from local
const getlocaltodo = () => {
  let todos = localStorage.getItem("todos")
    ? JSON.parse(localStorage.getItem("todos"))
    : [];

  todos.forEach((todo) => {
    const li = createtodoelement(todo);
    items.appendChild(li);
  });
};
// delete data from local
const deletelocalstorage = (id) => {
  let todos = JSON.parse(localStorage.getItem("todos")) || [];
  todos = todos.filter((t) => t.id != id);

  localStorage.setItem("todos", JSON.stringify(todos));
};
//update data from local
const updatelocalstorage = (id, newtext) => {
  let todos = JSON.parse(localStorage.getItem("todos")) || [];

  todos = todos.map((t) => (t.id == id ? { ...t, text: newtext } : t));
  localStorage.setItem("todos", JSON.stringify(todos));
};

//making listeners
addbtn.addEventListener("click", addtodo);
items.addEventListener("click", (e) => {
  if (e.target.classList.contains("editbtn")) {
    edittodo = e.target.parentElement;
    inputbox.value = edittodo.querySelector("p").textContent;
    addbtn.textContent = "edit";
  }

  if (e.target.classList.contains("deletebtn")) {
    const li = e.target.parentElement;
    const id = Number(li.dataset.id);
    const text = li.querySelector("p").textContent;

    deletelocalstorage(id);
    li.remove();
  }
});

getlocaltodo();
