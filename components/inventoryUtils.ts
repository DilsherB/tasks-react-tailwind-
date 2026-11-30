export interface InventoryItem {
  id: string;
  name: string;
  category: string;
  status: string;
  quantity: number;
  unitPrice: number;
}

export interface SortConfig {
  column: string | null;
  direction: "↑" | "↓";
}

export const SEARCHABLE_FIELDS = [
  "id",
  "name",
  "category",
  "status",
  "quantity",
  "unitPrice",
  "totalPrice",
] as const;

export const getItemField = (
  item: InventoryItem,
  column: string,
): string | number | undefined => {
  if (column === "total price" || column === "totalPrice") {
    return item.unitPrice * item.quantity;
  }
  return item[column as keyof InventoryItem];
};

export const filterItems = (
  items: InventoryItem[],
  searchString: string,
  searchField: string,
): InventoryItem[] => {
  const query = searchString.trim().toLowerCase();
  if (!query) return items;
  const fieldsToCheck =
    searchField === "all" ? [...SEARCHABLE_FIELDS] : [searchField];
  return items.filter((item) =>
    fieldsToCheck.some((field) => {
      const rawValue = getItemField(item, field);
      if (rawValue === undefined || rawValue === null) return false;
      return String(rawValue).toLowerCase().includes(query);
    }),
  );
};

export const sortItems = (
  items: InventoryItem[],
  sort: SortConfig,
): InventoryItem[] => {
  if (!sort.column) return items;
  return [...items].sort((a, b) => {
    const valueA = getItemField(a, sort.column!);
    const valueB = getItemField(b, sort.column!);
    let result: number;
    if (typeof valueA === "string" && typeof valueB === "string") {
      result = valueA.localeCompare(valueB, undefined, {
        numeric: true,
        sensitivity: "base",
      });
    } else {
      result = Number(valueA) - Number(valueB);
    }
    return sort.direction === "↑" ? result : -result;
  });
};
