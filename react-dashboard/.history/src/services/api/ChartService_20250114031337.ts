const ChartService = {
    getChartData(): Promise<SalesDataType[]> {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve([
                    { name: "Jan", vendas: 4000 },
                    { name: "Feb", vendas: 3000 },
                    { name: "Mar", vendas: 5000 },
                    { name: "Apr", vendas: 7000 },
                ]);
            }, 2000);
        });
    },
    getUserTableData(): Promise<TabelaDataType> {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve({
                    columns: [
                        { field: 'id', headerName: 'ID', width: 90 },
                        { field: 'name', headerName: 'Name', width: 150 },
                        { field: 'email', headerName: 'Email', width: 200 },
                    ],
                    rows: [
                        { id: 1, name: 'John Doe', email: 'john@example.com' },
                        { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
                        { id: 3, name: 'Alice Brown', email: 'alice@example.com' },
                        { id: 4, name: 'Bob White', email: 'bob@example.com' },
                    ],
                });
            }, 2000);
        });
    },
};


export default ChartService;