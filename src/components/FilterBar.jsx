import React from 'react';

const FilterBar = ({ genre, setGenre, rating, setRating, onFilter }) => {
  return (
    <div className="filter-bar">
      <select value={genre} onChange={(e) => setGenre(e.target.value)}>
        <option value="">All Genres</option>
        <option value="28">Action</option>
        <option value="35">Comedy</option>
        <option value="18">Drama</option>
      </select>

      <select value={rating} onChange={(e) => setRating(e.target.value)}>
        <option value="">All Ratings</option>
        <option value="5">Above 5</option>
        <option value="7">Above 7</option>
        <option value="8">Above 8</option>
      </select>

      <button onClick={onFilter}>Apply Filters</button>
    </div>
  );
};

export default FilterBar;