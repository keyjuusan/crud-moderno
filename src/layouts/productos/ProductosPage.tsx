import { useEffect, useState } from "react";
import Tabla, { type Filters } from "../../components/Tabla";
import { columns } from "./columns";
import type { Producto } from "./types";
import axios from "axios";

export default function ProductosPage() {
  const [productos, setProductos] = useState<Producto[]>([])
  const [filters, setFilters] = useState<Filters>({
    search: "",
    pagination: {
      pageIndex: 0,
      pageSize: 10
    }
  })
  const [rowCount, setRowCount] = useState<number>(0)

  useEffect(() => {
    const url = filters.search === "" ? 'https://dummyjson.com/products' : 'https://dummyjson.com/products/search'

    const params = filters.search === "" ? {
        limit:filters.pagination.pageSize,
        skip:filters.pagination.pageIndex * filters.pagination.pageSize,
      } : {
        limit:filters.pagination.pageSize,
        skip:filters.pagination.pageIndex * filters.pagination.pageSize,
        q:filters.search
      }

    axios.get(url, {params}).then(({ data }) => {
      setProductos(data.products)
      setRowCount(data.total)
    }).catch(err => {
      console.error("No se pudieron consultar los productos", err)
    })
  }, [filters])

  return (
    <div className="flex flex-col justify-center">
      <h1 className="text-3xl">Productos</h1>
      <Tabla<Producto> columns={columns} data={productos} filters={filters} setFilters={setFilters} rowCount={rowCount} />
    </div>
  )
}
