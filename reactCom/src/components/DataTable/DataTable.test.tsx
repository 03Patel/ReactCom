import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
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
];

describe('DataTable', () => {
  test('renders headers', () => {
    render(<DataTable data={data} columns={columns} />);
    expect(screen.getByText('ID')).toBeInTheDocument();
    expect(screen.getByText('Name')).toBeInTheDocument();
  });

  test('renders rows', () => {
    render(<DataTable data={data} columns={columns} />);
    expect(screen.getByText('Alice')).toBeInTheDocument();
    expect(screen.getByText('Bob')).toBeInTheDocument();
  });

  test('selectable rows', () => {
    const handleSelect = jest.fn();
    render(<DataTable data={data} columns={columns} selectable onRowSelect={handleSelect} />);
    fireEvent.click(screen.getByText('Alice'));
    expect(handleSelect).toHaveBeenCalledWith([data[0]]);
  });

  test('loading state', () => {
    render(<DataTable data={[]} columns={columns} loading />);
    expect(screen.getByText('Loading...')).toBeInTheDocument();
  });

  test('empty state', () => {
    render(<DataTable data={[]} columns={columns} />);
    expect(screen.getByText('No data available')).toBeInTheDocument();
  });
});
