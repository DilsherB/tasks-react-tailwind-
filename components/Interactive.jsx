"use client";
import React, { useState } from "react";
import { items } from "./data";

function Interactive() {
  const [searchString, setSearchString] = useState("");
  const [searchField, setSearchField] = useState("all");
  // const setSearch = () => {
  //   setSearchString((prev) => prev += prev)
  // }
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

  const getItemField = (item, column) => {
    if (column === "total price" || column === "totalPrice") {
      return item.unitPrice * item.quantity;
    }
    return item[column];
  };

  const query = searchString.trim().toLowerCase();
  const searchableFields = [
    "id",
    "name",
    "category",
    "status",
    "quantity",
    "unitPrice",
    "totalPrice",
  ];
  const filteredItems = !query
    ? items
    : items.filter((item) => {
        const fieldsToCheck =
          searchField === "all" ? searchableFields : [searchField];
        return fieldsToCheck.some((field) => {
          const rawValue = getItemField(item, field);
          if (rawValue === undefined || rawValue === null) return false;
          return String(rawValue).toLowerCase().includes(query);
        });
      });

  const sortedItems = [...filteredItems].sort((a, b) => {
    if (!sort.column) return 0;
    const valueA = getItemField(a, sort.column);
    const valueB = getItemField(b, sort.column);
    let result;
    if (typeof valueA === "string" && typeof valueB === "string") {
      result = valueA.localeCompare(valueB, undefined, {
        numeric: true,
        sensitivity: "base",
      });
    } else {
      result = valueA - valueB;
    }
    return sort.direction === "↑" ? result : -result;
  });

  const getSortIcon = (column) =>
    sort.column === column ? sort.direction : "↕";

  return (
    <div>
      <div
        id="searchdiv"
        className="mb-4 flex w-full max-w-xl flex-col gap-2 text-slate-700 sm:flex-row"
      >
        <label htmlFor="search" className="relative flex-1">
          <span className="sr-only">Search items</span>
          <svg
            aria-hidden="true"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-500"
          >
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-4-4" />
          </svg>
          <input
            type="search"
            name="search"
            id="search"
            className="h-10 w-full rounded-lg border border-slate-300 bg-white pl-10 pr-28 text-sm shadow-sm outline-none transition placeholder:text-slate-400 focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
            placeholder="Search items..."
            value={searchString}
            onChange={(e) => setSearchString(e.target.value)}
          />
          <span
            aria-live="polite"
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600"
          >
            {filteredItems.length} {filteredItems.length === 1 ? "match" : "matches"}
          </span>
        </label>
        <label htmlFor="search-field" className="flex items-center gap-2 text-sm font-medium">
          <span className="whitespace-nowrap text-slate-400">Search in</span>
          <select
            id="search-field"
            value={searchField}
            onChange={(e) => setSearchField(e.target.value)}
            className="h-10 cursor-pointer rounded-lg border border-slate-300 bg-white px-3 text-sm shadow-sm outline-none transition focus:border-sky-500 focus:ring-2 focus:ring-sky-100"
          >
            <option value="all">All fields</option>
            <option value="id">ID</option>
            <option value="name">Name</option>
            <option value="category">Category</option>
            <option value="status">Status</option>
            <option value="quantity">Quantity</option>
            <option value="unitPrice">Unit Price</option>
            <option value="totalPrice">Total Price</option>
          </select>
        </label>
      </div>
      <table className="w-full border-collapse border border-slate-300 text-left text-sm px-2">
        <thead className="bg-slate-400">
          <tr>
            <th className="border border-slate-300 px-4 py-3 text-xl font-bold">
              #<span className="ml-2 cursor-pointer"></span>
            </th>
            <th className="border border-slate-300 px-4 py-3 text-xl font-bold">
              ID
              <span
                onClick={() => handleSort("id")}
                className="ml-2 cursor-pointer"
              >
                {getSortIcon("id")}
              </span>
            </th>
            <th className="border border-slate-300 px-4 py-3 text-xl font-bold">
              Name
              <span
                onClick={() => handleSort("name")}
                className="ml-2 cursor-pointer"
              >
                {getSortIcon("name")}
              </span>
            </th>
            <th className="border border-slate-300 px-4 py-3 text-xl font-bold">
              Category
              <span
                onClick={() => handleSort("category")}
                className="ml-2 cursor-pointer"
              >
                {getSortIcon("category")}
              </span>
            </th>
            <th className="border border-slate-300 px-4 py-3 text-xl font-bold">
              Status
              <span
                onClick={() => handleSort("status")}
                className="ml-2 cursor-pointer"
              >
                {getSortIcon("status")}
              </span>
            </th>
            <th className="border border-slate-300 px-4 py-3 text-xl font-bold">
              Quantity
              <span
                onClick={() => handleSort("quantity")}
                className="ml-2 cursor-pointer"
              >
                {getSortIcon("quantity")}
              </span>
            </th>
            <th className="border border-slate-300 px-4 py-3 text-xl font-bold">
              Unit Price
              <span
                onClick={() => handleSort("unitPrice")}
                className="ml-2 cursor-pointer"
              >
                {getSortIcon("unitPrice")}
              </span>
            </th>
            <th className="border border-slate-300 px-4 py-3 text-xl font-bold">
              Total Price
              <span
                onClick={() => handleSort("total price")}
                className="cursor-pointer"
              >
                {getSortIcon("total price")}
              </span>
            </th>
          </tr>
        </thead>
        <tbody>
          {sortedItems.map((item, index) => (
            <tr key={item.id} className="border border-b-2">
              <td className="border border-slate-300 px-4">{index + 1}</td>
              <td className="border border-slate-300 px-4 whitespace-nowrap">
                {item.id}
              </td>
              <td className="border border-slate-300 px-4 whitespace-nowrap">
                {item.name}
              </td>
              <td className="border border-slate-300 px-4 text-center align-middle">
                {item.category}
              </td>
              <td className="border border-slate-300 px-4 text-center align-middle whitespace-nowrap">
                {item.status}
              </td>
              <td className="border border-slate-300 px-4 text-center align-middle">
                {item.quantity}
              </td>
              <td className="border border-slate-300 px-4 text-center align-middle">
                {item.unitPrice}
              </td>
              <td className="border border-slate-300 px-4 text-center align-middle">
                {item.unitPrice * item.quantity}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Interactive;
