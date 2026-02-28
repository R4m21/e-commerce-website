export const filterReducer = (state, action) => {
  switch (action.type) {
    case 'SET_SEARCH':
      return { ...state, searchTerm: action.payload };
    case 'SET_CATEGORY':
      return { ...state, selectedCategory: action.payload };
    case 'TOGGLE_TAG':
      return {
        ...state,
        selectedTags: state.selectedTags.includes(action.payload)
          ? state.selectedTags.filter((t) => t !== action.payload)
          : [...state.selectedTags, action.payload],
      };
    case 'SET_PRICE_RANGE':
      return { ...state, priceRange: action.payload };
    case 'SET_MIN_RATING':
      return { ...state, minRating: action.payload };
    case 'SET_SORT':
      return { ...state, sortBy: action.payload };
    case 'TOGGLE_OUT_OF_STOCK':
      return { ...state, showOutOfStock: !state.showOutOfStock };
    case 'TOGGLE_DISCOUNTED':
      return { ...state, onlyDiscounted: !state.onlyDiscounted };
    case 'SET_MIN_REVIEWS':
      return { ...state, minReviews: action.payload };
    case 'CLEAR_ALL':
      return {
        searchTerm: '',
        selectedCategory: '',
        selectedTags: [],
        priceRange: { min: 0, max: 1000 },
        minRating: 0,
        sortBy: 'name',
        showOutOfStock: false,
        onlyDiscounted: false,
        minReviews: 0,
      };
    default:
      return state;
  }
};