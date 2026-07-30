export const analyticsSummary = {
  score: 86,

  insights: [
    "Tus gastos disminuyeron un 12% este mes.",
    "Tu capacidad de ahorro está mejorando.",
    "Detectamos mayor gasto durante los fines de semana.",
  ],

  categories: [
    {
      name: "Comida",
      amount: "$320",
      percentage: 65,
    },
    {
      name: "Transporte",
      amount: "$120",
      percentage: 30,
    },
    {
      name: "Servicios",
      amount: "$95",
      percentage: 20,
    },
    {
      name: "Ocio",
      amount: "$180",
      percentage: 40,
    },
  ],

  monthlyData: [
    {
      month: "Enero",
      income: 3000,
      expenses: 2100,
    },
    {
      month: "Febrero",
      income: 3400,
      expenses: 2200,
    },
    {
      month: "Marzo",
      income: 3600,
      expenses: 2400,
    },
    {
      month: "Abril",
      income: 3900,
      expenses: 2500,
    },
  ],

  trends: [
    {
      title: "Ahorro mensual",
      value: "+18%",
      description:
        "Tu capacidad de ahorro aumentó respecto al mes anterior.",
      positive: true,
    },

    {
      title: "Gastos variables",
      value: "-12%",
      description:
        "Reduciste gastos innecesarios este periodo.",
      positive: true,
    },

    {
      title: "Suscripciones",
      value: "+8%",
      description:
        "Detectamos un aumento en servicios recurrentes.",
      positive: false,
    },
  ],

  status: {
    level: "Excelente",
    description:
      "Tus finanzas muestran una tendencia saludable.",
  },

  recommendations: [
    "Considera aumentar tu fondo de emergencia.",
    "Revisa tus suscripciones activas.",
    "Mantén tu porcentaje actual de ahorro.",
  ],

  aiInsight: {
    title:
      "Análisis personalizado",

    message:
      "Detectamos que podrías mejorar tu ahorro reduciendo gastos variables durante los fines de semana.",

    impact:
      "+8% capacidad de ahorro",
  },
};