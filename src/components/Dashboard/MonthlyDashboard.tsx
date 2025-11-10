import React, { useEffect, useState } from "react";
import { getMonthlySummary, Transaction } from "../../api/transactions";
import BalanceCard from "./BalanceCard";
import TransactionsChart from "./TransactionsChart";
import ExpensesPieChart from "./ExpensesPieChart";
import TransactionsTable from "./TransactionsTable";
import { Box, Stack, Button, Typography, useMediaQuery, useTheme } from "@mui/material";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import { alpha } from "@mui/material/styles";

export default function MonthlyDashboard() {
  const [summary, setSummary] = useState<
    { month: string; income: number; expenses: number; transactions: Transaction[] }[]
  >([]);
  const [selectedMonthIndex, setSelectedMonthIndex] = useState(0);
  const [selectedType, setSelectedType] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  useEffect(() => {
    const fetchData = async () => {
      const data = await getMonthlySummary();
      setSummary(data);
    };
    fetchData();
  }, []);

  if (!summary.length) return <div>Загрузка...</div>;

  const currentMonth = summary[selectedMonthIndex];

  // Только для таблицы
  const filteredTransactions = currentMonth.transactions.filter(
    (t) =>
      (selectedType === "" || t.type === selectedType) &&
      (selectedCategory === "" || t.category === selectedCategory)
  );

  const panelShadow =
    theme.palette.mode === "light"
      ? "0 2px 10px rgba(96, 69, 184, 0.25)"
      : "0 2px 12px rgba(0,0,0,0.6)";

  // Цвет заголовков по теме
  const headingColor = theme.palette.mode === "light" ? "#4536a7" : "#c7b7ff";

  return (
    <Stack spacing={3} sx={{ width: "100%" }}>
      {/* Заголовок */}
      <Typography variant="h5" sx={{ fontWeight: 700, color: headingColor }}>
        Финансовый обзор
      </Typography>

      {/* Переключатель месяцев */}
      <Stack direction={isSmallScreen ? "column" : "row"} spacing={2} alignItems="center" flexWrap="wrap">
        <CalendarTodayIcon sx={{ color: theme.palette.primary.main, fontSize: 28 }} />
        <Stack direction="row" spacing={2} flexWrap="wrap">
          {summary.map((s, index) => {
            const selected = index === selectedMonthIndex;
            return (
              <Button
                key={s.month}
                onClick={() => {
                  setSelectedMonthIndex(index);
                  setSelectedType("");
                  setSelectedCategory("");
                }}
                size="small"
                sx={{
                  borderRadius: "20px",
                  minWidth: 80,
                  textTransform: "none",
                  backgroundColor: selected
                    ? theme.palette.primary.main
                    : theme.palette.background.paper,
                  color: selected ? theme.palette.primary.contrastText : theme.palette.primary.main,
                  boxShadow: panelShadow,
                  "&:hover": {
                    backgroundColor: selected
                      ? theme.palette.primary.dark
                      : alpha(theme.palette.primary.main, 0.08),
                    transform: "translateY(-2px)",
                  },
                }}
              >
                {s.month}
              </Button>
            );
          })}
        </Stack>
      </Stack>

      {/* Баланс */}
      <BalanceCard month={currentMonth.month} income={currentMonth.income} expenses={currentMonth.expenses} />

      {/* Аналитика (график + диаграмма) */}
      <Stack spacing={2}>
        <Typography variant="h5" sx={{ fontWeight: 700, color: headingColor }}>
          Аналитика транзакций
        </Typography>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "7fr 5fr" },
            gap: { xs: 2, md: 2 },
            alignItems: "stretch",
            height: { xs: "auto", md: 450 },
          }}
        >
          <Box sx={{ width: "100%", minHeight: { xs: 320, md: "auto" }, display: "flex" }}>
            <TransactionsChart transactions={currentMonth.transactions} />
          </Box>

          <Box sx={{ width: "100%", minHeight: { xs: 320, md: "auto" }, display: "flex" }}>
            <ExpensesPieChart transactions={currentMonth.transactions} />
          </Box>
        </Box>
      </Stack>

      {/* Таблица транзакций с фильтрами */}
      <Box
        sx={{
          borderRadius: 4,
          p: 2,
          background: theme.palette.background.paper,
          boxShadow: panelShadow,
          transition: "all 0.3s ease",
          "&:hover": {
            transform: "translateY(-2px)",
            boxShadow:
              theme.palette.mode === "light"
                ? "0 4px 18px rgba(96, 69, 184, 0.25)"
                : "0 6px 16px rgba(0,0,0,0.7)",
          },
        }}
      >
        <Typography variant="h5" sx={{ mb: 2, color: headingColor, fontWeight: 600 }}>
          История транзакций
        </Typography>
        <TransactionsTable
          transactions={filteredTransactions}
          selectedType={selectedType}
          setSelectedType={setSelectedType}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />
      </Box>
    </Stack>
  );
}
