import React, { useState } from 'react';
import { InputField } from './components/InputField/InputField';
import { DataTable } from './components/DataTable/DataTable';
import { ColumnType } from './types';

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

function App() {
  const [inputValue, setInputValue] = useState('');
  const [selectedRows, setSelectedRows] = useState<User[]>([]);

  return (
    <div className="p-8 space-y-8">
      <h1 className="text-2xl font-bold">React UI Components Demo</h1>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">InputField</h2>
        <InputField
          label="Name"
          placeholder="Enter your name"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          helperText="Type your name here"
          showClear
        />
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-semibold">DataTable</h2>
        <DataTable
          data={data}
          columns={columns}
          selectable
          onRowSelect={(rows) => setSelectedRows(rows)}
        />
        <p>Selected Rows: {selectedRows.map((r) => r.name).join(', ')}</p>
      </section>
    </div>
  );
}

export default App;
