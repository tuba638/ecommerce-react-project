const Filters = ({ setSearch, setCategory, setSort }) => {
  return (
    <div className="filters">
      <input
        placeholder="Search product"
        onChange={e => setSearch(e.target.value)}
      />

      <select onChange={e => setCategory(e.target.value)}>
        <option value="">All Categories</option>
        <option value="electronics">Electronics</option>
        <option value="fashion">Fashion</option>
        <option value="furniture">Furniture</option>
      </select>

      <select onChange={e => setSort(e.target.value)}>
        <option value="">Sort by price</option>
        <option value="low">Low → High</option>
        <option value="high">High → Low</option>
      </select>

      <button onClick={() => {
        setSearch("");
        setCategory("");
        setSort("");
      }}>
        Clear Filters
      </button>
    </div>
  );
};

export default Filters;
