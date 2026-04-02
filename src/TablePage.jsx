import { getCoreRowModel, useReactTable } from "@tanstack/react-table";

const TablePage = () => {

    const data = [
        { id: 1, name: "John", age: 28 },
        { id: 2, name: "Jane", age: 32 },
        { id: 3, name: "Bob", age: 25 },
    ];

    const columns = [
        {
            accessorKey: "id",
            header: "ID",
        },
        {
            accessorKey: "name",
            header: "Name",
        },
        {
            accessorKey: "age",
            header: "Age",
        }
    ]

    const table = useReactTable({
        data,
        columns,
        getCoreRowModel:getCoreRowModel(),
    });

    return (
        <div>
            Table Page
        </div>
    )
}

export default TablePage;