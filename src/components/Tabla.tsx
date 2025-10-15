import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  type ColumnDef,
} from "@tanstack/react-table";
import type { Dispatch, SetStateAction } from "react";

export type Pagination = {
  pageIndex: number;
  pageSize: number;
};

export type Filters = {
  pagination: Pagination;
  search: string;
};

type Props<TEntidad> = {
  columns: ColumnDef<TEntidad>[];
  data: TEntidad[];
  rowCount: number;
  filters: Filters;
  setFilters: Dispatch<SetStateAction<Filters>>;
};

export default function Tabla<TEntidad>({
  columns,
  data,
  rowCount,
  filters,
  setFilters,
}: Props<TEntidad>) {
  
  const table = useReactTable({
    columns,
    data,
    getCoreRowModel: getCoreRowModel(),
    manualPagination: true,
    rowCount,
    onPaginationChange: (updater) =>
      //@ts-expect-error @ts-ignore
      setFilters({ ...filters, pagination: updater(filters.pagination) }),
    onGlobalFilterChange: (currentValue) =>
      setFilters({ ...filters, search: currentValue }),
    state: {
      pagination: filters.pagination,
      globalFilter: filters.search,
    },
  });

  return (
    <div className="flex flex-col gap-3">
      <div>
        <input
          placeholder="Search..."
          className="p-1 border border-amber-50"
          value={filters.search}
          onChange={(e) => table.setGlobalFilter(e.target.value)}
        />
      </div>
      <div className="overflow-auto md:w-[700px]  ">
        <table className="table-auto scroll-auto dark:bg-[#333] w-full">
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <th key={header.id} className="border border-gray-400">
                    {flexRender(
                      header.column.columnDef.header,
                      header.getContext()
                    )}
                  </th>
                ))}
              </tr>
            ))}
          </thead>
          <tbody>
            {data.length
              ? table.getCoreRowModel().rows.map((row) => (
                  <tr key={row.id}>
                    {row.getVisibleCells().map((cell) => (
                      <td key={cell.id} className="border border-gray-400">
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext()
                        )}
                      </td>
                    ))}
                  </tr>
                ))
              : table.getHeaderGroups().map((headerGroup) => (
                  <tr key={headerGroup.id} className="animate-pulse">
                    {headerGroup.headers.map((header) => (
                      <th
                        key={header.id}
                        className="w-10 h-3 border border-gray-700 bg-gray-500"
                      ></th>
                    ))}
                  </tr>
                ))}
          </tbody>
        </table>
      </div>

      <div className="flex gap-4">
        <button
          onClick={() => table.firstPage()}
          disabled={!table.getCanPreviousPage()}
        >
          {"<<"}
        </button>
        <button
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          {"<"}
        </button>
        <button
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          {">"}
        </button>
        <button
          onClick={() => table.lastPage()}
          disabled={!table.getCanNextPage()}
        >
          {">>"}
        </button>
        <select
          value={table.getState().pagination.pageSize}
          onChange={(e) => {
            table.setPageSize(Number(e.target.value));
          }}
        >
          {[10, 20, 30, 40, 50].map((pageSize) => (
            <option className="dark:bg-[#333]" key={pageSize} value={pageSize}>
              {pageSize}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
