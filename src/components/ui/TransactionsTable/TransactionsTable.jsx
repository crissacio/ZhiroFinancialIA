import Card from "../Card/Card";


import styles from "./TransactionsTable.module.css";


function TransactionsTable({
  transactions,
}) {

  return (
    <Card>

      <div className={styles.container}>

        <table>

          <thead>

            <tr>

              <th>
                Nombre
              </th>

              <th>
                Categoría
              </th>

              <th>
                Fecha
              </th>

              <th>
                Importe
              </th>

            </tr>

          </thead>


          <tbody>

            {
              transactions.map((transaction) => (

                <tr key={transaction.id}>

                  <td>
                    {transaction.name}
                  </td>


                  <td>
                    {transaction.category}
                  </td>


                  <td>
                    {transaction.date}
                  </td>


                  <td
                    className={
                      transaction.type === "income"
                        ? styles.income
                        : styles.expense
                    }
                  >

                    {
                      transaction.amount > 0
                        ? `+€${transaction.amount}`
                        : `-€${Math.abs(transaction.amount)}`
                    }

                  </td>

                </tr>

              ))
            }

          </tbody>


        </table>

      </div>

    </Card>
  );
}


export default TransactionsTable;