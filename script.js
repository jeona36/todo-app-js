const todoList = JSON.parse(localStorage.getItem('todoList')) || [];

renderTodoList();

/*window.addEventListener("keydown",(event)=>{
    if(event.key === "Enter"){
      addTodo();
    };
  });
*/

const textarea = document.querySelector('.name-input');

textarea.addEventListener('input', () => {
  textarea.style.height = 'auto';
  textarea.style.height = textarea.scrollHeight + 'px';
});

function renderTodoList() {
  let todoListHTML = '';

  /*(loop using for)
  for(let i = 0; i< todoList.length; i++){
    const todoObject = todoList[i];
    const name = todoObject.name;
    const dueDate = todoObject.dueDate;
      //(shortcuts):
    //const {name} = todoObject;
    //const {dueDate} = todoObject;
    //or const {name, dueDate} = todoObject;
    const html = `
    <div class ='name-todo'>${name}</div> 
    <div class ='date-todo'>${dueDate}</div>
    <button onclick ="
      todoList.splice(${i}, 1);
      renderTodoList();
      saveToStorage();
    " class = "delete-button">Delete</button>
    `;
    todoListHTML += html;
  }*/

  //Easier way to loop through an array. (forEach takes a function which takes two values the first one are the values of the array 
  //and the second one are the indexs. for the naming of the parameters we can choose any name).
  //(loop using .forEach)
  todoList.forEach((todoObject, index) => {
    const name = todoObject.name;
    const dueDate = todoObject.dueDate;
    //(shortcuts):
    //const {name} = todoObject;
    //const {dueDate} = todoObject;
    //or const {name, dueDate} = todoObject;
    const html = `
      <div class= "todo-item">
        <div class ='name-todo'>${name}</div> 
        <div class ='date-todo'>${dueDate}</div>
        <button class = "delete-button js-delete-button">Delete</button>
      </div>
      `;
    todoListHTML += html;
  });

  document.querySelector('.js-todo-list')
    .innerHTML = todoListHTML;
  //since the delete buttons are just a string we should select them after creating the HTML (todoListHTML).
  //and since we have numbers of buttons we should use (querySelectorAll) to select them all.
  //if we console.log the buttons we will find out that they are a group of arrays so we can loop through them using .forEach method.
  //and as we know .forEach takes a function which takes two parameters one for the values inside the array and one for the index.
  document.querySelectorAll('.js-delete-button')
    .forEach((deleteButton, index) => {
      deleteButton.addEventListener('click', () => {
        todoList.splice(index, 1);
        renderTodoList();
        saveToStorage();
      });
    });
};

document.querySelector('.js-add-button').
  addEventListener('click', () => {
    addTodo();
  });



function addTodo() {
  const inputElement = document.querySelector('.js-name-input');
  const name = inputElement.value;
  const dateInputElement = document.querySelector('.js-date-input');
  const dueDate = dateInputElement.value;

  if (!name || !dueDate) {
    return;
  };

  todoList.push({
    name: name,
    dueDate: dueDate
    //(shortcuts if property and value are same)
    //name,
    //dueDate
  });

  inputElement.value = '';
  dateInputElement.value = '';
  textarea.style.height = 'auto';
  renderTodoList();
  saveToStorage();
};

function saveToStorage() {
  localStorage.setItem('todoList', JSON.stringify(todoList));
};





















