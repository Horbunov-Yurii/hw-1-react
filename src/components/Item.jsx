function Item ({item}){
    return (
        <li >
            <h2>{item.title}</h2>
            <p>{item.completed ? "Виконано": "НЕ виконано"}</p>
          </li>
    )
}

export default Item