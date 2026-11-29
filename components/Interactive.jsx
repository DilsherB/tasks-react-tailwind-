"use client";
import React, { useState } from "react";
import { items } from "./data";
import { resume } from "react-dom/server";

function Interactive() {
  const [sort, setSort] = useState({
    column: null,
    directionIcon: "↑",
    direction: "asc",
  });
  const handleSort = (column) => {
    setSort((prev) => ({
      column,
      directionIcon:
        prev.column === column && prev.directionIcon === "↑" ? "↓" : "↑",
    }));
  };

  const getSortedValues = (item, column) => {
    if (column === "total price") {
      return item.unitPrice * item.quantity;
    }
    return item[column];
  };

  const sortedItems = [...items].sort((a, b) => {
    if (!sort.column) return 0;
    const valueA = getSortedValues(a, sort.column);
    const valueB = getSortedValues(b, sort.column);
    let result;
    if (typeof valueA === "string" && typeof valueB === "string") {
      result = valueA.localeCompare(valueB, undefined, {
        numeric: true,
        sensitivity: "base",
      });
    } else {
      result = valueA - valueB;
    }
    return sort.directionIcon === "↑" ? result : -result;
  });

  const getSortedIcon = (column) =>
    sort.column === column ? sort.directionIcon : "↕";

  return (
    <table className="w-full border-collapse border border-slate-300 text-left text-sm px-2">
      <thead className="bg-slate-400">
        <tr>
          <th className="border border-slate-300 px-4 py-3 text-xl font-bold">
            #
            <span
              className="ml-2 cursor-pointer"
            >
            </span>
          </th>
          <th className="border border-slate-300 px-4 py-3 text-xl font-bold">
            ID
            <span
              onClick={() => handleSort("id")}
              className="ml-2 cursor-pointer"
            >
              {getSortedIcon("id")}
            </span>
          </th>
          <th className="border border-slate-300 px-4 py-3 text-xl font-bold">
            Name
            <span
              onClick={() => handleSort("name")}
              className="ml-2 cursor-pointer"
            >
              {getSortedIcon("name")}
            </span>
          </th>
          <th className="border border-slate-300 px-4 py-3 text-xl font-bold">
            Category
            <span
              onClick={() => handleSort("category")}
              className="ml-2 cursor-pointer"
            >
              {getSortedIcon("category")}
            </span>
          </th>
          <th className="border border-slate-300 px-4 py-3 text-xl font-bold">
            Status
            <span
              onClick={() => handleSort("status")}
              className="ml-2 cursor-pointer"
            >
              {getSortedIcon("status")}
            </span>
          </th>
          <th className="border border-slate-300 px-4 py-3 text-xl font-bold">
            Quantity
            <span
              onClick={() => handleSort("quantity")}
              className="ml-2 cursor-pointer"
            >
              {getSortedIcon("quantity")}
            </span>
          </th>
          <th className="border border-slate-300 px-4 py-3 text-xl font-bold">
            Unit Price
            <span
              onClick={() => handleSort("unitPrice")}
              className="ml-2 cursor-pointer"
            >
              {getSortedIcon("unitPrice")}
            </span>
          </th>
          <th className="border border-slate-300 px-4 py-3 text-xl font-bold">
            Total Price
            <span
              onClick={() => handleSort("total price")}
              className="cursor-pointer"
            >
              {getSortedIcon("total price")}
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
  );
}

export default Interactive;
