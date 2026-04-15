import "../../css/components/listing/ListingControls.css";

export default function ListingControls({
  search,
  sort,
  pageSize,
  onSearchChange,
  onSortChange,
  onPageSizeChange,
}) {
  return (
    <div className="listing-controls">
      <label className="listing-control-group listing-control-search">
        <span className="listing-control-label">Search</span>
        <input
          type="text"
          value={search}
          onChange={(event) => onSearchChange(event.target.value)}
          placeholder="Search by name, brand or category..."
          className="listing-control-input"
        />
      </label>

      <label className="listing-control-group listing-control-sort">
        <span className="listing-control-label">Sort</span>
        <select
          value={sort}
          onChange={(event) => onSortChange(event.target.value)}
          className="listing-control-input"
        >
          <option value="name-asc">Name (A-Z)</option>
          <option value="name-desc">Name (Z-A)</option>
          <option value="price-asc">Price (Low to High)</option>
          <option value="price-desc">Price (High to Low)</option>
        </select>
      </label>

      <label className="listing-control-group listing-control-page-size">
        <span className="listing-control-label">Show per page</span>
        <select
          value={pageSize}
          onChange={(event) => onPageSizeChange(Number(event.target.value))}
          className="listing-control-input"
        >
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={15}>15</option>
          <option value={20}>20</option>
        </select>
      </label>
    </div>
  );
}
