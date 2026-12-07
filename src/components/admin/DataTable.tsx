import type { ReactNode } from "react";

export interface DataTableColumn<T> {
  key: string;
  header: string;
  align?: "left" | "right";
  cell: (row: T) => ReactNode;
}

interface DataTableProps<T> {
  columns: DataTableColumn<T>[];
  rows: T[];
  getRowKey: (row: T) => string;
  emptyMessage?: string;
}

export function DataTable<T>({
  columns,
  rows,
  getRowKey,
  emptyMessage = "No sample records match the current filter.",
}: DataTableProps<T>) {
  if (rows.length === 0) {
    return (
      <div className="bg-admin-surface border border-admin-border rounded-[12px] p-8 text-center">
        <p className="text-[14px] leading-[22px] text-admin-muted">
          {emptyMessage}
        </p>
      </div>
    );
  }

  return (
    <div className="bg-admin-surface border border-admin-border rounded-[12px] overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead className="bg-admin-surface-low border-b border-admin-border">
            <tr>
              {columns.map((column) => (
                <th
                  key={column.key}
                  scope="col"
                  className={`px-4 md:px-5 py-3.5 text-admin-muted ${
                    column.align === "right" ? "text-right" : "text-left"
                  }`}
                >
                  <span className="text-[12px] leading-[16px] tracking-[0.2px] font-medium">
                    {column.header}
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-admin-border">
            {rows.map((row) => (
              <tr
                key={getRowKey(row)}
                className="hover:bg-admin-surface-low transition-colors duration-100"
              >
                {columns.map((column) => (
                  <td
                    key={column.key}
                    className={`px-4 md:px-5 py-3.5 ${
                      column.align === "right" ? "text-right" : "text-left"
                    }`}
                  >
                    {column.cell(row)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
