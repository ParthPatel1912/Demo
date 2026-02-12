import React from 'react'

const Todo = () => {
    const [list, setList] = React.useState([]);
    const ref = React.useRef();
    const addList = () => {
        if (ref.current.value === "") return;
        setList([...list, {text: ref.current.value, completed: false}])
        ref.current.value = "";
    }
    const todoComplete = (index) => {
        const newList = [...list];
        newList[index].completed = !newList[index].completed;
        setList(newList);
    }
  return (
    <div>
      <textarea name="" id="" ref={ref} cols="30" rows="10"></textarea>
      <button onClick={addList}>Add</button>

        {list.length === 0 && <p>No items</p>}
        {list.length > 0 &&
            <ul>
                {list.map((item, index) => {
                    return <li key={index}>
                        <span>{item.text}</span>
                        <input type="checkbox" name="" id="" checked={item.completed} onChange={() => todoComplete(index)}/>
                    </li>
                })}
            </ul>
        }
    </div>
  )
}

export default Todo
