import {
  financialGoals,
} from "@/data/financialData";


import GoalCard from "@/components/ui/GoalCard/GoalCard";


function Goals() {

  return (
    <div>

      <h1>
        Metas financieras
      </h1>


      <p>
        Construye objetivos y controla tu progreso.
      </p>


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
          financialGoals.map((goal) => (

            <GoalCard
              key={goal.id}
              name={goal.name}
              current={goal.current}
              target={goal.target}
            />

          ))
        }

      </section>


    </div>
  );
}


export default Goals;