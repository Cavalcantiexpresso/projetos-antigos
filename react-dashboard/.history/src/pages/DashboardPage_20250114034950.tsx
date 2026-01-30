import { CircularProgress } from "@mui/material";
import { Suspense } from "react";
import BarChart from "../components/BarChart";
import ChartService from "../services/api/ChartService";
import ErrorBoundary from "../components/ErrorBoundary";
import UserTable from "../components/UserTable";





const DashboardPage = () => {
    const fetchSalesDataPromise = ChartService.getChartData();
    return (
        <ErrorBoundary>
            <Suspense fallback={<CircularProgress />}>
                <UserTable />
                <BarChart fetchSalesData={fetchSalesDataPromise} />
            </Suspense>
        </ErrorBoundary>
    );
};
export default DashboardPage;