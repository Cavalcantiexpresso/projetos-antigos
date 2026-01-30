import { BarChart as MUIBarChart } from "@mui/x-charts/BarChart";
import { GridColDef, DataGrid } from "@mui/x-data-grid";
import React from "react";
import { use, useEffect, useState } from "react"

interface IBarChart {
    fetchSalesData: Promise<SalesDataType[]>;
}
const BarChart: React.FC<IBarChart> = ({ fetchSalesData }) => {
    const salesData = use(fetchSalesData);
    return (
        <MUIBarChart
            xAxis={[{ scaleType: "band", dataKey: "name" }]}
            dataset={salesData}
            series={[{ dataKey: "vendas", label: "vendas" }]}
            width={500}
            height={300}
        />
    );
};


export default BarChart;
const rows = [
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
    { id: 3, name: 'Alice Brown', email: 'alice@example.com' },
    { id: 4, name: 'Bob White', email: 'bob@example.com' },
];
const columns: GridColDef[] = [
    { field: 'id', headerName: 'ID', width: 90 },
    { field: 'name', headerName: 'Name', width: 150 },
    { field: 'email', headerName: 'Email', width: 200 },
];

export default function App() {
    const [loading, setLoading] = useState(true);
    const [tableRows, setTableRows] = useState([]);

    useEffect(() => {
        // Simula um carregamento assíncrono
        setTimeout(() => {
            setTableRows(rows);
            setLoading(false);
        }, 2000); // 2 segundos para simular carregamento
    }, []);

    return (
        <div style={{ height: 300, width: '100%' }}>
            <DataGrid
                rows={tableRows}
                columns={columns}
                pageSize={4}
                rowsPerPageOptions={[5]}
                loading={loading} />
        </div>
    );
}
