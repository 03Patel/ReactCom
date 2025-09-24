// src/components/DataTable/DataTable.tsx
import React, { useState } from 'react';
import { ColumnType } from '../../types';

export interface DataTableProps<T> {
  data: T[];
  columns: ColumnType<T>[];
  loading?: boolean;
  selectable?: boolean;
  onRowSelect?: (selectedRows: T[]) => void;
}

export const DataTable = <T extends { [key: string]: any }>({
  data,
  columns,
  loading = false,
  selectable = false,
  onRowSelect,
}: DataTableProps<T>) => {
  const [selectedRows, setSelectedRows] = useState<T[]>([]);

  const handleRowSelect = (row: T) => {
    let newSelected: T[] = [];
    if (selectedRows.includes(row)) {
      newSelected = selectedRows.filter(r => r !== row);
    } else {
      newSelected = selectable ? [row] : [...selectedRows, row];
    }
    setSelectedRows(newSelected);
    onRowSelect?.(newSelected);
  };

  if (loading) return <div className="p-4">Loading...</div>;
  if (!data.length) return <div className="p-4">No data available</div>;

  return (
    <table className="min-w-full border-collapse border">
      <thead>
        <tr>
          {columns.map((col) => (
            <th key={col.key} className="border px-4 py-2 bg-gray-100 text-left">
              {col.title}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {data.map((row, idx) => (
          <tr
            key={idx}
            onClick={() => selectable && handleRowSelect(row)}
            className={`hover:bg-gray-50 cursor-pointer ${
              selectedRows.includes(row) ? 'bg-blue-100' : ''
            }`}
          >
            {columns.map((col) => (
              <td key={col.key} className="border px-4 py-2">
                {row[col.dataIndex]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
};
