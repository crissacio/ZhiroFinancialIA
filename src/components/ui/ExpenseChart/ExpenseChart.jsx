import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";


import Card from "../Card/Card";

import styles from "./ExpenseChart.module.css";


function ExpenseChart({
  data,
}) {

  return (
    <Card>

      <div className={styles.container}>

        <h2>
          Evolución financiera
        </h2>


        <ResponsiveContainer
          width="100%"
          height={250}
        >

          <LineChart data={data}>

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip />


            <Line
              type="monotone"
              dataKey="income"
              stroke="#2563eb"
              strokeWidth={3}
            />


            <Line
              type="monotone"
              dataKey="expenses"
              stroke="#ef4444"
              strokeWidth={3}
            />


          </LineChart>

        </ResponsiveContainer>


      </div>

    </Card>
  );
}


export default ExpenseChart;