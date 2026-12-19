import s from './ProductFilters.module.css'

export default function ProductFilters({ sales, filters, onChange }) {
  function change({ target }) {
    const value = target.type === 'checkbox' ? target.checked : target.value
    onChange({ ...filters, [target.name]: value })
  }

  return (
    <div className={s.filters}>
      <div>
        Price
        {['from', 'to'].map(name => (
          <input key={name} type="number" step="0.01" min="0" name={name}
            value={filters[name]} onChange={change} placeholder={name} aria-label={'Price ' + name} />
        ))}
      </div>
      {!sales && (
        <label>
          Discounted items
          <input type="checkbox" name="discounted" checked={filters.discounted} onChange={change} />
        </label>
      )}
      <label>
        Sorted
        <select name="sort" value={filters.sort} onChange={change}>
          <option value="">by default</option>
          <option value="new">newest</option>
          <option value="desc">price: high to low</option>
          <option value="asc">price: low to high</option>
          <option value="name">by name</option>
        </select>
      </label>
    </div>
  )
}
