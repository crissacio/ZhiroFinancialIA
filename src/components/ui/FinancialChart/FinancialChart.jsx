import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";


import Card from "../Card/Card";


import {
  monthlyData,
} from "@/data/financialData";


import styles from "./FinancialChart.module.css";



function FinancialChart() {


  return (

    <Card>


      <div className={styles.container}>


        <h2>
          Evolución financiera
        </h2>



        <ResponsiveContainer
          width="100%"
          height={300}
        >


          <LineChart
            data={monthlyData}
          >


            <CartesianGrid
              strokeDasharray="3 3"
            />



            <XAxis
              dataKey="month"
            />



            <YAxis />



            <Tooltip />



            <Line

              type="monotone"

              dataKey="income"

              stroke="#16a34a"

              strokeWidth={3}

            />



            <Line

              type="monotone"

              dataKey="expenses"

              stroke="#dc2626"

              strokeWidth={3}

            />


          </LineChart>


        </ResponsiveContainer>


      </div>


    </Card>

  );

}



export default FinancialChart;