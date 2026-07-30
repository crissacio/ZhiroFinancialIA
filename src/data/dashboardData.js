export const dashboardSummary = {

  balance: "$12,450",

  balanceChange: "+8.4%",

  income: "$4,500",

  expenses: "$2,100",


  savings: {

    current: "$850",

    goal: "$1,000",

    percentage:85,

  },


  activity:[

    {
      name:"Supermercado",
      amount:"-$80",
      type:"expense",
    },

    {
      name:"Transporte",
      amount:"-$20",
      type:"expense",
    },

    {
      name:"Salario",
      amount:"+$2,500",
      type:"income",
    },

  ],


  monthlyData:[

    {
      month:"Enero",
      income:3000,
      expenses:2100,
    },

    {
      month:"Febrero",
      income:3400,
      expenses:2200,
    },

    {
      month:"Marzo",
      income:3600,
      expenses:2400,
    },

    {
      month:"Abril",
      income:3900,
      expenses:2500,
    },

  ],


  aiRecommendation:{

    title:"Oportunidad detectada",

    message:
    "Tus gastos variables bajaron este mes. Si mantienes esta tendencia podrías aumentar tu ahorro.",

    impact:
    "+12% capacidad de ahorro",

  },


};