"use client";
import React from "react";
import type { InventoryItem } from "./inventoryUtils";

interface InventoryTableProps {
  items: InventoryItem[];
  onSort: (column: string) => void;
  getSortIcon: (column: string) => string;
}

export default function InventoryTable({
  items,
  onSort,
  getSortIcon,
}: InventoryTableProps) {
  return (
    <table className="w-full border-collapse border border-slate-300 text-left text-sm px-2">
      <thead className="bg-slate-400">
        <tr>
          <th className="border border-slate-300 px-4 py-3 text-xl font-bold">
            #<span className="ml-2 cursor-pointer"></span>
          </th>
          <th className="border border-slate-300 px-4 py-3 text-xl font-bold">
            ID
            <span onClick={() => onSort("id")} className="ml-2 cursor-pointer">
              {getSortIcon("id")}
            </span>
          </th>
          <th className="border border-slate-300 px-4 py-3 text-xl font-bold">
            Name
            <span
              onClick={() => onSort("name")}
              className="ml-2 cursor-pointer"
            >
              {getSortIcon("name")}
            </span>
          </th>
          <th className="border border-slate-300 px-4 py-3 text-xl font-bold">
            Category
            <span
              onClick={() => onSort("category")}
              className="ml-2 cursor-pointer"
            >
              {getSortIcon("category")}
            </span>
          </th>
          <th className="border border-slate-300 px-4 py-3 text-xl font-bold">
            Status
            <span
              onClick={() => onSort("status")}
              className="ml-2 cursor-pointer"
            >
              {getSortIcon("status")}
            </span>
          </th>
          <th className="border border-slate-300 px-4 py-3 text-xl font-bold">
            Quantity
            <span
              onClick={() => onSort("quantity")}
              className="ml-2 cursor-pointer"
            >
              {getSortIcon("quantity")}
            </span>
          </th>
          <th className="border border-slate-300 px-4 py-3 text-xl font-bold">
            Unit Price
            <span
              onClick={() => onSort("unitPrice")}
              className="ml-2 cursor-pointer"
            >
              {getSortIcon("unitPrice")}
            </span>
          </th>
          <th className="border border-slate-300 px-4 py-3 text-xl font-bold">
            Total Price
            <span
              onClick={() => onSort("total price")}
              className="cursor-pointer"
            >
              {getSortIcon("total price")}
            </span>
          </th>
        </tr>
      </thead>
      <tbody>
        {items.length === 0 ? (
          <tr>
            <td
              colSpan={8}
              className="border border-slate-300 px-4 py-4 text-center text-slate-400"
            >
              No matching record found
            </td>
          </tr>
        ) : (
          items.map((item, index) => (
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
          ))
        )}
      </tbody>
    </table>
  );
}
