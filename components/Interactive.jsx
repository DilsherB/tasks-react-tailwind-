"use client";
import React, { useState } from "react";
import { items } from "./data";
import { filterItems, sortItems } from "./inventoryUtils";
import SearchBar from "./SearchBar";
import InventoryTable from "./InventoryTable";

function Interactive() {
  const [searchString, setSearchString] = useState("");
  const [searchField, setSearchField] = useState("all");
  const [sort, setSort] = useState({
    column: null,
    direction: "↑",
  });
  const handleSort = (column) => {
    setSort((prev) => ({
      column,
      direction: prev.column === column && prev.direction === "↑" ? "↓" : "↑",
    }));
  };

  const getSortIcon = (column) =>
    sort.column === column ? sort.direction : "↕";

  const filteredItems = filterItems(items, searchString, searchField);

  const sortedItems = sortItems(filteredItems, sort);

  return (
    <div>
      <SearchBar
        searchString={searchString}
        onSearchChange={setSearchString}
        searchField={searchField}
        onSearchFieldChange={setSearchField}
        matchCount={filteredItems.length}
      />
      <InventoryTable
        items={sortedItems}
        onSort={handleSort}
        getSortIcon={getSortIcon}
      />
    </div>
  );
}

export default Interactive;
