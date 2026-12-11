import ItemCard from './ItemCard.jsx'

export default function ItemList({ items }) {
  return (
    <ul className="list">
      {items.map((item) => (
        <li key={item.id}>
          <ItemCard item={item} to={`/items/${item.id}`} />
        </li>
      ))}
    </ul>
  )
}
