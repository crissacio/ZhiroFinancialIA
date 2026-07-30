import { useState } from "react";

import {
  transactions,
} from "@/data/financialData";


import TransactionFilters from "@/components/ui/TransactionFilters/TransactionFilters";
import TransactionInsight from "@/components/ui/TransactionInsight/TransactionInsight";
import TransactionsTable from "@/components/ui/TransactionsTable/TransactionsTable";


function Transactions() {

  const [search, setSearch] = useState("");

  const [category, setCategory] = useState("all");


  const filteredTransactions =
    transactions.filter((transaction) => {

      const matchesSearch =
        transaction.name
          .toLowerCase()
          .includes(search.toLowerCase());


      const matchesCategory =
        category === "all"
          ? true
          : transaction.category === category;


      return matchesSearch && matchesCategory;

    });



  return (
    <div>

      <h1>
        Transacciones
      </h1>


      <p>
        Gestiona y analiza tus movimientos financieros.
      </p>


      <TransactionInsight />


      <TransactionFilters

        search={search}

        setSearch={setSearch}

        category={category}

        setCategory={setCategory}

      />


      <TransactionsTable
        transactions={filteredTransactions}
      />

    </div>
  );
}


export default Transactions;