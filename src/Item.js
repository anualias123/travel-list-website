export default function Item({item, onToggleChange, onDeleteItem}) {
    return(
        <li>
            <input type="checkbox" value ={item.packed} onChange={() => onToggleChange(item.id)}></input>
            <span style = {item.packed ? {textDecoration: "line-through"} : {}}>
            {item.quantity} {item.description}
            </span>
            <button onClick={() => onDeleteItem(item.id)}>❌</button>
        </li>
    );
}