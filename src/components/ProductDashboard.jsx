// Lodash imports
import { useState, useCallback } from "react";
import cloneDeep from "lodash/cloneDeep";
import uniqBy from "lodash/uniqBy";
import sortBy from "lodash/sortBy";
import filter from "lodash/filter";
import debounce from "lodash/debounce";
import get from "lodash/get";

export default function ProductDashboard({ products = [] }) {
  // Clean props
  const cleanProducts = uniqBy(products, "id");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [sort, setSort] = useState("price");
  const [items, setItems] = useState(cleanProducts);

  // Debounced search update
  const handleSearch = useCallback(
    debounce((value) => {
      setSearch(value);
    }, 400),
    []
  );

  // Filter + search + category
  const filtered = filter(items, (item) => {
    const name = get(item, "name", "").toLowerCase();
    const matchesSearch = name.includes(search.toLowerCase());

    const matchesCategory = category === "all" || item.category === category;

    return matchesSearch && matchesCategory;
  });

  // Deep update product price
  const updatePrice = (id, newPrice) => {
    const copy = cloneDeep(items);
    const product = copy.find((p) => p.id === id);
    if (product) product.price = newPrice;
    setItems(copy);
  };

  // Sorting
  const sorted = sortBy(filtered, sort);

  return (
    <div>
      <h2>Product Dashboard</h2>

      {/* SEARCH */}
      <input
        placeholder="Search..."
        onChange={(e) => handleSearch(e.target.value)}
      />

      {/* CATEGORY */}
      <select onChange={(e) => setCategory(e.target.value)}>
        <option value="all">All</option>
        <option value="tech">Tech</option>
        <option value="fashion">Fashion</option>
      </select>

      {/* SORT */}
      <select onChange={(e) => setSort(e.target.value)}>
        <option value="price">Sort by Price</option>
        <option value="name">Sort by Name</option>
      </select>

      {/* BUTTON: DEEP UPDATE */}
      <button onClick={() => updatePrice(1, 1800)}>
        Increase Laptop Price
      </button>

      {/* RENDER */}
      <ul>
        {sorted.map((p) => (
          <li key={p.id}>
            {p.name} – ${p.price} ({p.category})
          </li>
        ))}
      </ul>
    </div>
  );
}
