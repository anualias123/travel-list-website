export default function Stats({items}) {
    const listLength = items.length;
    return (
        <div>You have {listLength} items on your list, and you already packed x(X%)</div>
    );
}