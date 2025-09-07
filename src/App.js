import Logo from './Logo';
import Form from './Form';
import PackingList from './PackingList';
import Stats from './Stats';
import { useState } from 'react';

export default function App() {

  const [items, setItems] = useState([]);
  function handleAddItems(item) {
    setItems((items) =>[...items, item]);
  }

  function handleToggleChange(id) {
    setItems((items) => 
      items.map((item) => 
      item.id === id ? {...item, packed : !item.packed} : item)
    );
    console.log(items);
  }

  function handleDeleteItem(id) {
    setItems((items) =>
    items.filter((item) => item.id !== id));
  }

  function handleClearList() {
    const confirmed = window.confirm("Are you sure you want to delete it permanently?");
    if (confirmed) setItems([]);
  }

  return(
    <div className="app">
      <Logo />
      <Form addItems = {handleAddItems}/>
      <PackingList items = {items} 
        onToggleChange = {handleToggleChange}
        onDeleteItem = {handleDeleteItem}
        onClearList = {handleClearList}
      />
      <Stats items = {items}/>
    </div>
  );
}

