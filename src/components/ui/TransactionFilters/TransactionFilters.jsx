import styles from "./TransactionFilters.module.css";


function TransactionFilters({
  search,
  setSearch,
  category,
  setCategory,
}) {

  return (
    <div className={styles.container}>

      <input
        type="text"
        placeholder="Buscar movimiento..."
        value={search}
        onChange={(event) =>
          setSearch(event.target.value)
        }
      />


      <select
        value={category}
        onChange={(event) =>
          setCategory(event.target.value)
        }
      >

        <option value="all">
          Todas las categorías
        </option>

        <option value="Alimentación">
          Alimentación
        </option>

        <option value="Movilidad">
          Movilidad
        </option>

        <option value="Servicios">
          Servicios
        </option>

        <option value="Ingreso">
          Ingresos
        </option>

      </select>

    </div>
  );
}


export default TransactionFilters;