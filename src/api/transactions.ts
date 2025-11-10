export interface Transaction {
  id: number;
  date: string; // "01 марта", "03 апреля"
  amount: number;
  category: string;
  type: "доход" | "расход";
}

let transactions: Transaction[] = [
  // Март
  { id: 1, date: "01 марта", amount: 2000, category: "Зарплата", type: "доход" },
  { id: 2, date: "03 марта", amount: 150, category: "Фриланс", type: "доход" },
  { id: 3, date: "05 марта", amount: 500, category: "Аренда", type: "расход" },
  { id: 4, date: "06 марта", amount: 120, category: "Транспорт", type: "расход" },
  { id: 5, date: "08 марта", amount: 80, category: "Еда", type: "расход" },
  { id: 6, date: "10 марта", amount: 150, category: "Еда", type: "расход" },
  { id: 7, date: "12 марта", amount: 200, category: "Развлечения", type: "расход" },
  { id: 8, date: "15 марта", amount: 100, category: "Покупки", type: "расход" },
  { id: 9, date: "20 марта", amount: 300, category: "Бонус", type: "доход" },

  // Апрель
  { id: 10, date: "01 апреля", amount: 2200, category: "Зарплата", type: "доход" },
  { id: 11, date: "03 апреля", amount: 180, category: "Фриланс", type: "доход" },
  { id: 12, date: "05 апреля", amount: 700, category: "Аренда", type: "расход" },
  { id: 13, date: "07 апреля", amount: 250, category: "Покупки", type: "расход" },
  { id: 14, date: "08 апреля", amount: 200, category: "Еда", type: "расход" },
  { id: 15, date: "10 апреля", amount: 100, category: "Транспорт", type: "расход" },
  { id: 16, date: "12 апреля", amount: 50, category: "Развлечения", type: "расход" },
  { id: 17, date: "18 апреля", amount: 400, category: "Бонус", type: "доход" },

  // Май
  { id: 18, date: "01 мая", amount: 2500, category: "Зарплата", type: "доход" },
  { id: 19, date: "03 мая", amount: 300, category: "Фриланс", type: "доход" },
  { id: 20, date: "05 мая", amount: 600, category: "Аренда", type: "расход" },
  { id: 21, date: "07 мая", amount: 220, category: "Покупки", type: "расход" },
  { id: 22, date: "10 мая", amount: 180, category: "Еда", type: "расход" },
  { id: 23, date: "12 мая", amount: 150, category: "Транспорт", type: "расход" },
  { id: 24, date: "15 мая", amount: 300, category: "Покупки", type: "расход" },
  { id: 25, date: "20 мая", amount: 500, category: "Бонус", type: "доход" },
];

// Получить транзакции
export async function getTransactions(): Promise<Transaction[]> {
  await new Promise((resolve) => setTimeout(resolve, 300));
  return [...transactions];
}

// Получить расходы и доходы по месяцам
export async function getMonthlySummary(): Promise<
  { month: string; income: number; expenses: number; transactions: Transaction[] }[]
> {
  await new Promise((resolve) => setTimeout(resolve, 300));

  const summaryMap: Record<string, { income: number; expenses: number; transactions: Transaction[] }> = {};

  transactions.forEach((t) => {
    // Берём месяц из даты: "01 марта" -> "марта"
    const monthMatch = t.date.match(/[а-яА-Я]+/);
    const month = monthMatch ? monthMatch[0] : "Неизвестно";

    if (!summaryMap[month]) summaryMap[month] = { income: 0, expenses: 0, transactions: [] };

    if (t.type === "доход") summaryMap[month].income += t.amount;
    else summaryMap[month].expenses += t.amount;

    summaryMap[month].transactions.push(t);
  });

  // Чтобы месяцы шли в нужном порядке
  const monthOrder = ["марта", "апреля", "мая"];

  return monthOrder
    .filter((m) => summaryMap[m])
    .map((month) => ({
      month,
      income: summaryMap[month].income,
      expenses: summaryMap[month].expenses,
      transactions: summaryMap[month].transactions,
    }));
}
