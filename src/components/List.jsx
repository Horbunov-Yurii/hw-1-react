import Item from "./Item"

function List({tasks}){
    return (
        <ul>{tasks.map((item)=> {
        return (
          <Item key={item.id} item={item}/>
        )
      })}</ul>
    )
}


export default List