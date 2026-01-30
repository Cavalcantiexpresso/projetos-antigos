import { CircularProgress } from "@mui/material";
import { Suspense } from "react";
import ChartService from "../services/api/ChartService";
import { BarChart } from "@mui/x-charts";





const DashboardPage = () => {
    const fetchSalesDataPromise = ChartService.getChartData();
    return (
        <Suspense fallback={<CircularProgress />}>
            <BarChart fetchSalesData={fetchSalesDataPromise} />
        </Suspense>
    );
};
export default DashboardPage;