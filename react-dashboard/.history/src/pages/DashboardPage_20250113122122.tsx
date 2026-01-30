import { CircularProgress } from "@mui/material";
import { Suspense } from "react";
import { BarChart } from "../components/BarChart";
import ChartService from "../services/api/ChartService";





const DashboardPage = () => {
    const fetchSalesDataPromise = ChartService.getChartData();
    return (
        <Suspense fallback={<CircularProgress />}>
            <BarChart fetchSalesData={fetchSalesDataPromise} />
        </Suspense>
    );
};
export default DashboardPage;