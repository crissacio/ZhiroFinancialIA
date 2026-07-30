import {
  budgets,
} from "@/data/financialData";


import BudgetCard from "@/components/ui/BudgetCard/BudgetCard";
import BudgetAlert from "@/components/ui/BudgetAlert/BudgetAlert";


function Budget() {

  return (
    <div>

      <h1>
        Presupuesto mensual
      </h1>


      <p>
        Controla tus límites y evita excesos.
      </p>


      <BudgetAlert />


      <section
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(3, minmax(250px, 1fr))",
          gap: "1.5rem",
          marginTop: "2rem",
        }}
      >

        {
          budgets.map((budget) => (

            <BudgetCard
              key={budget.id}
              category={budget.category}
              limit={budget.limit}
              spent={budget.spent}
            />

          ))
        }


      </section>


    </div>
  );
}


export default Budget;