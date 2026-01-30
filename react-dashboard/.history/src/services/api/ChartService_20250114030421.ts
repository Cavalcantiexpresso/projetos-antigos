const ChartService = {
    getChartData(): Promise<SalesDataType[]> {
        return new Promise((resolve) => {
            setTimeout(() => {
                resolve([
                    { name: "Jan", sales: 4000 },
                    { name: "Feb", sales: 3000 },
                    { name: "Mar", sales: 5000 },
                    { name: "Apr", sales: 7000 },
                ]);
            }, 2000);
        });
    },
    // getUserTableData(): Promise<{ columns: GridColDef[]; rows: unknown[] }> {
    //     return new Promise((resolve) => {
    //         setTimeout(() => {
    //             resolve({
    //                 columns: [
    //                     { field: 'id', headerName: 'ID', width: 90 },
    //                     { field: 'name', headerName: 'Name', width: 150 },
    //                     { field: 'email', headerName: 'Email', width: 200 },
    //                 ],
    //                 rows: [
    //                     { id: 1, name: 'John Doe', email: 'john@example.com' },
    //                     { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
    //                     { id: 3, name: 'Alice Brown', email: 'alice@example.com' },
    //                     { id: 4, name: 'Bob White', email: 'bob@example.com' },
    //                 ],
    //             });
    //         }, 2000);
    //     });
    // },
};


export default ChartService;