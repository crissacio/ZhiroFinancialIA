import {
  dashboardSummary,
} from "@/data/dashboardData";


import BalanceCard from "@/components/ui/BalanceCard/BalanceCard";
import SavingsCard from "@/components/ui/SavingsCard/SavingsCard";
import RecentActivity from "@/components/ui/RecentActivity/RecentActivity";
import FinancialChart from "@/components/ui/FinancialChart/FinancialChart";
import AIRecommendation from "@/components/ui/AIRecommendation/AIRecommendation";

import Card from "@/components/ui/Card/Card";

import styles from "./Dashboard.module.css";


function Dashboard() {

  return (

    <div className={styles.page}>


      <header className={styles.header}>

        <h1>
          Dashboard financiero
        </h1>


        <p>
          Entiende tu dinero, no solo lo registres.
        </p>

      </header>



      <section className={styles.highlight}>


        <BalanceCard

          balance={
            dashboardSummary.balance
          }

          change={
            dashboardSummary.balanceChange
          }

        />


        <SavingsCard

          {...dashboardSummary.savings}

        />


      </section>




      <section className={styles.grid}>


        <Card>

          <h2>
            Resumen mensual
          </h2>


          <p>
            Ingresos:
            {" "}
            {dashboardSummary.income}
          </p>


          <p>
            Gastos:
            {" "}
            {dashboardSummary.expenses}
          </p>


        </Card>



        <RecentActivity

          activity={
            dashboardSummary.activity
          }

        />


      </section>





      <section className={styles.grid}>


        <FinancialChart

          data={
            dashboardSummary.monthlyData
          }

        />



        <AIRecommendation

          {...dashboardSummary.aiRecommendation}

        />


      </section>



    </div>

  );
}


export default Dashboard;