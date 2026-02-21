import React, { useState } from 'react'

const App = () => {
  const [todo, setTodo] = useState('');
  const [todoList, setTodoList] = useState([]);
  const [editId, setEditId] = useState(null);
  const [editText, setEditText] = useState('');

  const addTodo = () => {
    if (todo.trim() === '') return;
    setTodoList([...todoList, { id: Date.now(), text: todo, completed: false }]);
    setTodo('');
  };

  const toggleComplete = (id) => {
    setTodoList(
      todoList.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    );
  };

  const deleteTodo = (id) => {
    setTodoList(todoList.filter((item) => item.id !== id));
  };

  const startEdit = (id, text) => {
    setEditId(id);
    setEditText(text);
  };

  const saveEdit = (id) => {
    if (editText.trim() === '') return;
    setTodoList(
      todoList.map((item) =>
        item.id === id ? { ...item, text: editText } : item
      )
    );
    setEditId(null);
    setEditText('');
  };

  return (
    <div className='app-container'>
      <h1>To-Do List</h1>
      <div className='input-container'>
        <input
          type="text"
          placeholder='Add a new task...'
          value={todo}
          onChange={(e) => setTodo(e.target.value)}
        />
        <button className='add-btn' onClick={addTodo}>Add</button>
      </div>
      <ul className='todo-list'>
        {todoList.map((item) => (
          <li
            key={item.id}
            style={{
              cursor: 'pointer',
              textDecoration: item.completed ? 'line-through' : 'none',
              color: item.completed ? 'gray' : 'black'
            }}
          >
            {editId === item.id ? (
              <>
                <input
                  type="text"
                  value={editText}
                  onChange={(e) => setEditText(e.target.value)}
                />
                <button className='save-btn' onClick={() => saveEdit(item.id)}>Save</button>
                <button className='cancel-btn'onClick={() => setEditId(null)}>Cancel</button>
              </>
            ) : (
              <>
                <span onClick={() => toggleComplete(item.id)}>{item.text}</span>
                <button
                  className='edit-btn'
                  onClick={() => startEdit(item.id, item.text)}
                >
                  Edit
                </button>
                <button
                  className='delete-btn'
                  onClick={() => deleteTodo(item.id)}
                >
                  Delete
                </button>
              </>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;

