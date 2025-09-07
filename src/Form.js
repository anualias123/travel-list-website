import { useState } from "react";

export default function Form({addItems}) {
    const [quantity, setQuantity] = useState(1);
    const [description, setDescriptiion] = useState("");

    function handleFormSubmit(e) {
        e.preventDefault();
        const newItem = {description, quantity, packed : false, id : Date.now()};
        addItems(newItem);
        setQuantity(1);
        setDescriptiion("");
    }
    return (        
        <form className="add-form" onSubmit={handleFormSubmit}>
            <label>What do you need for your trip?</label>
            <select value={quantity} onChange={(e) => setQuantity(Number(e.target.value))}>
                {Array.from({length : 20}, (_, i) => (i+1)).map((el) => (
                    <option value={el} key={el}> 
                        {el}
                    </option>
                ))}
            </select>
            <input type="text" value={description} placeholder="item..." onChange={(e) => setDescriptiion(e.target.value)}/>
            <button>ADD</button>
        </form>

      
    );
}