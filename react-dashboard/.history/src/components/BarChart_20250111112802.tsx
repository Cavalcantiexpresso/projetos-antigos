import { BarChart as MUIBarChart } from "@mui/x-charts/BarChart";
import { use } from "react"

interface IBarChart {
    fetchSalesData: Promise<SalesDataType[]>;
}
const BarChart: React.FC<IBarChart> = ({ fetchSalesData }) => {
    const salesData = use(fetchSalesData);
    return (
        <MUIBarChart
            xAxis={[{ scaleType: "band", datakey: "name" }]}
            dataset={salesData}
            series={[{ dataKey: "sales", label: "Sales" }]}

        />
    );
};
export default BarChart;