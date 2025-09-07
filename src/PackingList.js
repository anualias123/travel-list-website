import Item from './Item';
import { useState } from 'react';

export default function PackingList({items, onToggleChange, onDeleteItem, onClearList}) {
    const [sortBy, setSortBy] = useState("input");

    let sortedItems;

    if(sortBy === 'input') sortedItems = items;
    if(sortBy === 'description') {
        sortedItems = items.slice().sort((a,b) => a.description.localeCompare(b.description));
    }
    if(sortBy === 'packed') {
        sortedItems = items.slice().sort((a,b) => Number(a.packed) - Number(b.packed));
    }
    return(
    <div>
        <ul className="list">
            {sortedItems.map((item) => 
                <Item item = {item}
                onToggleChange = {onToggleChange}
                onDeleteItem = {onDeleteItem}
                />
            )}
        </ul>        
         <div className = "actions">
            <select value = {sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="input">Sort By Input Order</option>
                <option value="description">Sort By Description</option>
                <option value="packed">Sort By packed Status</option>
            </select>
            <button onClick = {onClearList}>Clear List</button>
        </div>        
      </div>
    );
}