import styles from "./QuickQuestions.module.css";


function QuickQuestions({
  onSelect,
}) {

  const questions = [
    "¿Cuánto gasté este mes?",
    "¿Cómo puedo ahorrar más?",
    "¿Cuál es mi salud financiera?",
  ];


  return (
    <div className={styles.container}>

      {
        questions.map((question) => (

          <button
            key={question}
            onClick={() => onSelect(question)}
          >

            {question}

          </button>

        ))
      }

    </div>
  );
}


export default QuickQuestions;