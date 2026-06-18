import './Item.css';

function Item(props) {
    const itemName = props.name;
    return (<p className="hello">{itemName}</p>);
}

export default Item;