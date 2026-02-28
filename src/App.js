import React, { useState, useMemo, useCallback, useReducer } from "react";
import { Header } from "./components/Header";
import { FilterSidebar } from "./components/FilterSidebar";
import { TagFilter } from "./components/TagFilter";
import { ProductGrid } from "./components/ProductGrid";
import { Pagination } from "./components/Pagination";
import { Cart } from "./components/Cart";
import { ResultsInfo } from "./components/ResultsInfo";
import { filterReducer } from "./hooks/useFilterReducer";

const initialProducts = [
  {
    id: 1,
    name: "Laptop Pro",
    category: "Electronics",
    price: 999,
    rating: 4.8,
    inStock: true,
    tags: ["work", "gaming"],
    reviews: 245,
    discount: 10,
    inventory: 5,
  },
  {
    id: 2,
    name: "Wireless Mouse",
    category: "Electronics",
    price: 25,
    rating: 4.2,
    inStock: true,
    tags: ["work", "gaming"],
    reviews: 512,
    discount: 0,
    inventory: 50,
  },
  {
    id: 3,
    name: "Ergonomic Desk Chair",
    category: "Furniture",
    price: 150,
    rating: 4.5,
    inStock: false,
    tags: ["comfort", "work"],
    reviews: 89,
    discount: 15,
    inventory: 0,
  },
  {
    id: 4,
    name: "4K Monitor",
    category: "Electronics",
    price: 299,
    rating: 4.7,
    inStock: true,
    tags: ["work", "gaming", "display"],
    reviews: 178,
    discount: 5,
    inventory: 12,
  },
  {
    id: 5,
    name: "Mechanical Keyboard",
    category: "Electronics",
    price: 80,
    rating: 4.9,
    inStock: true,
    tags: ["gaming", "work"],
    reviews: 634,
    discount: 0,
    inventory: 30,
  },
  {
    id: 6,
    name: "Standing Desk",
    category: "Furniture",
    price: 250,
    rating: 4.3,
    inStock: true,
    tags: ["work", "health"],
    reviews: 145,
    discount: 20,
    inventory: 8,
  },
  {
    id: 7,
    name: "USB-C Hub",
    category: "Electronics",
    price: 45,
    rating: 3.8,
    inStock: true,
    tags: ["work", "connectivity"],
    reviews: 312,
    discount: 0,
    inventory: 100,
  },
  {
    id: 8,
    name: "Monitor Arm",
    category: "Furniture",
    price: 60,
    rating: 4.4,
    inStock: false,
    tags: ["work", "setup"],
    reviews: 201,
    discount: 25,
    inventory: 0,
  },
  {
    id: 9,
    name: "Desk Lamp",
    category: "Furniture",
    price: 35,
    rating: 4.1,
    inStock: true,
    tags: ["work", "health"],
    reviews: 89,
    discount: 10,
    inventory: 40,
  },
  {
    id: 10,
    name: "Gaming Headset",
    category: "Electronics",
    price: 120,
    rating: 4.6,
    inStock: true,
    tags: ["gaming", "audio"],
    reviews: 423,
    discount: 12,
    inventory: 15,
  },
];

export default function App() {
  const [products] = useState(initialProducts);
  const [cart, setCart] = useState([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const [filterState, dispatch] = useReducer(filterReducer, {
    searchTerm: "",
    selectedCategory: "",
    selectedTags: [],
    priceRange: { min: 0, max: 1000 },
    minRating: 0,
    sortBy: "name",
    showOutOfStock: false,
    onlyDiscounted: false,  
    minReviews: 0,
  });

  // TODO: Implement filtering and sorting logic here
  const processedData = useMemo(() => {
    let result = products;

    // TODO: Add all filtering logic
    // - searchTerm
    // - selectedCategory
    // - selectedTags (AND logic)
    // - priceRange
    // - minRating
    // - minReviews
    // - stock status
    // - onlyDiscounted

    // TODO: Add sorting logic
    // - name, price-asc, price-desc, rating, reviews, discount
    // - Remember to calculate discounted price for price sorts

    // logic for filter
    const getFilterResult = (obj) => {
      let tempResult = obj;
      // - searchTerm
      if (filterState.searchTerm) {
        tempResult = tempResult.filter((t) =>
          t.name.toLowerCase().includes(filterState.searchTerm.toLowerCase()),
        );
      }

      // - selectedCategory
      if (filterState.selectedCategory) {
        tempResult = tempResult.filter((t) =>
          t.category
            .toLowerCase()
            .includes(filterState.selectedCategory.toLowerCase()),
        );
      }

      // - selectedTags (AND logic)
      if (filterState.selectedTags.length) {
        tempResult = tempResult.filter((tr) => {
          const stg = filterState.selectedTags
            .map((st) => tr.tags.includes(st))
            .includes(true);
          return stg;
        });
      }

      // - priceRange
      if (filterState.priceRange) {
        tempResult = tempResult.filter(
          (tr) =>
            tr.price >= filterState.priceRange.min &&
            tr.price <= filterState.priceRange.max,
        );
      }

      // - minRating
      if (filterState.minRating) {
        tempResult = tempResult.filter(
          (tr) => tr.rating >= filterState.minRating,
        );
      }
      // - minReviews
      if (filterState.minReviews) {
        tempResult = tempResult.filter(
          (tr) => tr.reviews >= filterState.minReviews,
        );
      }
      // - stock status
      if (filterState.showOutOfStock) {
        tempResult = tempResult.filter(
          (tr) => !tr.inStock == filterState.showOutOfStock,
        );
      }

      // - onlyDiscounted
      if (filterState.onlyDiscounted) {
        tempResult = tempResult.filter((tr) => tr.discount > 0);
      }

      console.log("tempResult", filterState, tempResult);
      return tempResult;
    };
    result = getFilterResult(result);

    // logic for sorting
    const getSortingResult = (obj) => {
      let tempResult = obj;
      // - name
      switch (filterState.sortBy) {
        case "name":
          tempResult = tempResult.sort((a, b) => a.name.localeCompare(b.name));
          break;
        case "price-asc":
          tempResult = tempResult.sort((a, b) => a.price - b.price);
          break;
        case "price-desc":
          tempResult = tempResult.sort((a, b) => b.price - a.price);
          break;
        case "rating":
          tempResult = tempResult.sort((a, b) => b.rating - a.rating);
          break;
        case "reviews":
          tempResult = tempResult.sort((a, b) => b.reviews - a.reviews);
          break;
        case "discount":
          tempResult = tempResult.sort((a, b) => b.discount - a.discount);
          break;

        default:
          break;
      }

      return tempResult;
    };
    result = getSortingResult(result);

    // TODO: Apply pagination
    const totalItems = result.length;
    const totalPages = Math.ceil(totalItems / itemsPerPage);
    const startIdx = (currentPage - 1) * itemsPerPage;
    const paginatedItems = result.slice(startIdx, startIdx + itemsPerPage);

    return {
      items: paginatedItems,
      totalItems,
      totalPages,
      currentPage,
    };
  }, [products, filterState, currentPage]);

  const addToCart = useCallback((product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  }, []);

  const removeFromCart = useCallback((productId) => {
    setCart((prev) => prev.filter((item) => item.id !== productId));
  }, []);

  const cartTotal = useMemo(() => {
    return cart
      .reduce((sum, item) => {
        const discountedPrice = item.price * (1 - item.discount / 100);
        return sum + discountedPrice * item.quantity;
      }, 0)
      .toFixed(2);
  }, [cart]);

  const allTags = useMemo(() => {
    return [...new Set(products.flatMap((p) => p.tags))];
  }, [products]);

  const categories = useMemo(() => {
    return [...new Set(products.map((p) => p.category))];
  }, [products]);

  const handleClearFilters = useCallback(() => {
    dispatch({ type: "CLEAR_ALL" });
    setCurrentPage(1);
  }, []);

  return (
    <div
      style={{
        padding: "20px",
        maxWidth: "1400px",
        margin: "0 auto",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <Header cartItemsCount={cart.length} cartTotal={cartTotal} />

      <div
        style={{ display: "grid", gridTemplateColumns: "1fr 3fr", gap: "20px" }}
      >
        <FilterSidebar
          filterState={filterState}
          dispatch={dispatch}
          categories={categories}
          onClearFilters={handleClearFilters}
        />

        <div>
          <TagFilter
            allTags={allTags}
            selectedTags={filterState.selectedTags}
            onToggleTag={(tag) =>
              dispatch({ type: "TOGGLE_TAG", payload: tag })
            }
          />

          <ResultsInfo
            totalItems={processedData.totalItems}
            currentPage={processedData.currentPage}
            totalPages={processedData.totalPages}
            selectedTagsCount={filterState.selectedTags.length}
          />

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
              gap: "15px",
              marginBottom: "20px",
            }}
          >
            <ProductGrid items={processedData.items} onAddToCart={addToCart} />
          </div>

          <Pagination
            currentPage={processedData.currentPage}
            totalPages={processedData.totalPages}
            onPageChange={setCurrentPage}
          />

          <Cart cart={cart} onRemoveFromCart={removeFromCart} />
        </div>
      </div>
    </div>
  );
}
