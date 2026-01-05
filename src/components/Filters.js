import React from "react";


const Filters = ({
  categoryFilter,
  setCategoryFilter,
  difficultyFilter,
  setDifficultyFilter,
  categories,
  difficulties,
  onReset
}) => {
  return (
    <div className="filters-container">
      <select value={categoryFilter} onChange={e => setCategoryFilter(e.target.value)}>
        <option value="">All Categories</option>
        {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
      </select>

      <select value={difficultyFilter} onChange={e => setDifficultyFilter(e.target.value)}>
        <option value="">All Difficulty</option>
        {difficulties.map(diff => <option key={diff} value={diff}>{diff}</option>)}
      </select>

      <button onClick={onReset} className="reset-btn">Reset Filters</button>
    </div>
  );
};

export default Filters;
