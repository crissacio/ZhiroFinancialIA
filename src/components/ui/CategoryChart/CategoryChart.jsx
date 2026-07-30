import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts";


import Card from "../Card/Card";

import {
  expenseCategories,
} from "@/data/financialData";


import styles from "./CategoryChart.module.css";


const COLORS = [
  "#2563eb",
  "#16a34a",
  "#f59e0b",
  "#dc2626",
];


function CategoryChart() {
  return (
    <Card>

      <div className={styles.container}>

        <h2>
          Distribución de gastos
        </h2>


        <ResponsiveContainer
          width="100%"
          height={300}
        >

          <PieChart>

            <Pie
              data={expenseCategories}
              dataKey="value"
              nameKey="name"
              outerRadius={100}
            >

              {
                expenseCategories.map(
                  (_, index) => (
                    <Cell
                      key={index}
                      fill={COLORS[index]}
                    />
                  )
                )
              }

            </Pie>


            <Tooltip />

          </PieChart>

        </ResponsiveContainer>

      </div>

    </Card>
  );
}


export default CategoryChart; 