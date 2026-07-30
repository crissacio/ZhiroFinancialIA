import {
  analyticsSummary,
} from "@/data/analyticsData";


import HealthScore from "@/components/ui/HealthScore/HealthScore";
import ExpenseChart from "@/components/ui/ExpenseChart/ExpenseChart";
import CategoryBreakdown from "@/components/ui/CategoryBreakdown/CategoryBreakdown";
import InsightList from "@/components/ui/InsightList/InsightList";

import TrendCard from "@/components/ui/TrendCard/TrendCard";
import FinancialStatusCard from "@/components/ui/FinancialStatusCard/FinancialStatusCard";
import RecommendationCard from "@/components/ui/RecommendationCard/RecommendationCard";
import AIInsightCard from "@/components/ui/AIInsightCard/AIInsightCard";

import styles from "./Analytics.module.css";


function Analytics() {

  return (
    <div className={styles.page}>


      <header className={styles.header}>

        <h1>
          Estadísticas
        </h1>


        <p>
          Analiza tus hábitos financieros y descubre oportunidades de mejora.
        </p>

      </header>



      <section className={styles.gridPrimary}>


        <HealthScore
          score={analyticsSummary.score}
        />


        <InsightList
          insights={analyticsSummary.insights}
        />


        <ExpenseChart
          data={analyticsSummary.monthlyData}
        />


        <CategoryBreakdown
          categories={analyticsSummary.categories}
        />


      </section>




      <section className={styles.section}>

        <h2>
          Tendencias
        </h2>


        <div className={styles.gridThree}>


          {
            analyticsSummary.trends.map((trend) => (

              <TrendCard
                key={trend.title}
                {...trend}
              />

            ))
          }


        </div>


      </section>




      <section className={styles.gridSecondary}>


        <FinancialStatusCard
          {...analyticsSummary.status}
        />


        <RecommendationCard
          recommendations={
            analyticsSummary.recommendations
          }
        />


      </section>




      <section className={styles.section}>

        <AIInsightCard
          {...analyticsSummary.aiInsight}
        />

      </section>



    </div>
  );
}


export default Analytics;