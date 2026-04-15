import { useCallback, useEffect, useMemo, useState } from "react";
import StatusState from "../components/common/StatusState";
import ListingControls from "../components/listing/ListingControls";
import ProductCard from "../components/listing/ProductCard";
import useDebounce from "../hooks/useDebounce";
import { getProducts } from "../services/productService";
import "../css/pages/ListingPage.css";

function sortProducts(products, sort) {
  const sorted = [...products];
  if (sort === "name-asc") sorted.sort((a, b) => a.title.localeCompare(b.title));
  if (sort === "name-desc") sorted.sort((a, b) => b.title.localeCompare(a.title));
  if (sort === "price-asc") sorted.sort((a, b) => a.price - b.price);
  if (sort === "price-desc") sorted.sort((a, b) => b.price - a.price);
  return sorted;
}

export default function ListingPage() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("name-asc");
  const [pageSize, setPageSize] = useState(10);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const debouncedSearch = useDebounce(search, 300);

  const loadProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError("");
      const data = await getProducts();
      setProducts(data);
    } catch (requestError) {
      setError(requestError.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const filteredProducts = useMemo(() => {
    const term = debouncedSearch.toLowerCase();
    const matched = products.filter(
      (item) =>
        item.title.toLowerCase().includes(term) ||
        item.category.toLowerCase().includes(term) ||
        item.brand?.toLowerCase().includes(term)
    );
    return sortProducts(matched, sort);
  }, [products, debouncedSearch, sort]);

  useEffect(() => {
    setPage(1);
  }, [debouncedSearch, sort, pageSize]);

  const totalPages = Math.max(1, Math.ceil(filteredProducts.length / pageSize));
  const paginatedProducts = filteredProducts.slice(
    (page - 1) * pageSize,
    page * pageSize
  );

  return (
    <section>
      <ListingControls
        search={search}
        sort={sort}
        pageSize={pageSize}
        onSearchChange={setSearch}
        onSortChange={setSort}
        onPageSizeChange={setPageSize}
      />

      {loading ? <StatusState type="loading" message="Loading products..." /> : null}
      {error ? <StatusState type="error" message={error} onRetry={loadProducts} /> : null}

      {!loading && !error ? (
        <>
          <div className="listing-grid">
            {paginatedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {filteredProducts.length === 0 ? (
            <StatusState type="empty" message="No matching products found." />
          ) : (
            <div className="listing-pagination">
              <button
                type="button"
                onClick={() => setPage((current) => current - 1)}
                disabled={page === 1}
                className="listing-pagination-btn"
              >
                Previous
              </button>
              <span className="listing-pagination-text">
                Page {page} of {totalPages} ({pageSize} catalogs per page)
              </span>
              <button
                type="button"
                onClick={() => setPage((current) => current + 1)}
                disabled={page === totalPages}
                className="listing-pagination-btn"
              >
                Next
              </button>
            </div>
          )}
        </>
      ) : null}
    </section>
  );
}
