import React from 'react';
import { DataTable } from './DataTable';
import { ColumnType } from '../../types';

type User = { id: number; name: string; email: string };

const columns: ColumnType<User>[] = [
  { key: 'id', title: 'ID', dataIndex: 'id' },
  { key: 'name', title: 'Name', dataIndex: 'name' },
  { key: 'email', title: 'Email', dataIndex: 'email' },
];

const data: User[] = [
  { id: 1, name: 'Alice', email: 'alice@email.com' },
  { id: 2, name: 'Bob', email: 'bob@email.com' },
  { id: 3, name: 'Charlie', email: 'charlie@email.com' },
];

export default {
  title: 'Components/DataTable',
  component: DataTable,
};

export const Default = () => <DataTable data={data} columns={columns} />;

export const Selectable = () => (
  <DataTable
    data={data}
    columns={columns}
    selectable
    onRowSelect={(rows) => console.log('Selected Rows:', rows)}
  />
);

export const Loading = () => <DataTable data={[]} columns={columns} loading />;

export const Empty = () => <DataTable data={[]} columns={columns} />;
