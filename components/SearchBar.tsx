"use client";
import React from "react";

interface SearchBarProps {
  searchString: string;
  onSearchChange: (value: string) => void;
  searchField: string;
  onSearchFieldChange: (field: string) => void;
  matchCount: number;
}

export default function SearchBar({
  searchString,
  onSearchChange,
  searchField,
  onSearchFieldChange,
  matchCount,
}: SearchBarProps) {
  return (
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
          onChange={(e) => onSearchChange(e.target.value)}
        />
        <span
          aria-live="polite"
          className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-600"
        >
          {matchCount} {matchCount === 1 ? "match" : "matches"}
        </span>
      </label>
      <label
        htmlFor="search-field"
        className="flex items-center gap-2 text-sm font-medium"
      >
        <span className="whitespace-nowrap text-slate-400">Search in</span>
        <select
          id="search-field"
          value={searchField}
          onChange={(e) => onSearchFieldChange(e.target.value)}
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
  );
}
