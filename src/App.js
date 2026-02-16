import React, { useState } from 'react';

function App() {
  const [todos, setTodos] = useState([]);
  const [text, setText] = useState('');

  // 追加ボタンを押したときの処理
  const addTodo = () => {
    if (text === "") return;
    setTodos([...todos, text]);
    setText(''); // 入力欄を空にする
  };

  return (
    <div style={{ padding: '30px' }}>
      <h1>ToDoリスト</h1>
      <input 
        value={text} 
        onChange={(e) => setText(e.target.value)} 
        placeholder="やることを入力..."
      />
      <button onClick={addTodo}>追加</button>
      
      <ul>
        {todos.map((todo, index) => (
          <li key={index}>{todo}</li>
        ))}
      </ul>
    </div>
  );
}

export default App;