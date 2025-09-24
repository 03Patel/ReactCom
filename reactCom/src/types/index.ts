// src/types/index.ts

// Column type for DataTable
export type ColumnType<T> = {
  key: string;
  title: string;
  dataIndex: keyof T;
  sortable?: boolean;
};

// Common reusable options (example)
export interface Option {
  label: string;
  value: string | number;
}
