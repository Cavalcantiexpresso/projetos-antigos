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

                <BarChart fetchSalesData={fetchSalesDataPromise} />
            </Suspense>
              <Typography >
                <UserTable />

              </Typography>
        </ErrorBoundary>
    );
};
export default DashboardPage;