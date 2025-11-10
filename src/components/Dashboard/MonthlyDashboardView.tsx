import React, { useEffect, useState } from "react";
import { getMonthlySummary, Transaction } from "../../api/transactions";
import BalanceCard from "./BalanceCard";
import TransactionsChart from "./TransactionsChart";
import ExpensesPieChart from "./ExpensesPieChart";
import TransactionsTable from "./TransactionsTable";
import { Card, Stack, Button, Typography, Box, Paper } from "@mui/material";
import CalendarTodayIcon from "@mui/icons-material/CalendarToday";
import { useTheme } from "@mui/material/styles";

export default function MonthlyDashboard() {
  const [summary, setSummary] = useState<
    { month: string; income: number; expenses: number; transactions: Transaction[] }[]
  >([]);
  const [selectedMonthIndex, setSelectedMonthIndex] = useState(0);
  const [selectedType, setSelectedType] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");

  const theme = useTheme();
  const headingColor = theme.palette.mode === "light" ? "#4536a7" : "#c7b7ff";

  useEffect(() => {
    getMonthlySummary().then((data) => setSummary(data));
  }, []);

  if (!summary.length) return <div>Загрузка...</div>;

  const currentMonth = summary[selectedMonthIndex];
  const filteredTransactions = currentMonth.transactions.filter(
    (t) =>
      (selectedType === "" || t.type === selectedType) &&
      (selectedCategory === "" || t.category === selectedCategory)
  );

  // фикс-высота нужна Recharts
  const CARD_H_MOBILE = 320;
  const CARD_H_DESKTOP = 450;

  return (
    <Stack spacing={3} sx={{ width: "100%" }}>
      <Typography variant="h5" sx={{ fontWeight: 700, color: headingColor }}>
        Финансовый обзор
      </Typography>

      {/* Переключатель месяцев */}
      <Stack direction="row" spacing={2} alignItems="center" flexWrap="wrap">
        <CalendarTodayIcon sx={{ color: "#6b57d9" }} />
        <Stack direction="row" spacing={1} flexWrap="wrap">
          {summary.map((s, index) => (
            <Button
              key={s.month}
              onClick={() => {
                setSelectedMonthIndex(index);
                setSelectedType("");
                setSelectedCategory("");
              }}
              size="small"
              sx={{
                borderRadius: 2,
                textTransform: "none",
                backgroundColor: index === selectedMonthIndex ? "#6b57d9" : "#fff",
                color: index === selectedMonthIndex ? "#fff" : "#6b57d9",
              }}
            >
              {s.month}
            </Button>
          ))}
        </Stack>
      </Stack>

      {/* Баланс */}
      <BalanceCard month={currentMonth.month} income={currentMonth.income} expenses={currentMonth.expenses} />

      {/* Аналитика */}
      <Stack spacing={2}>
        <Typography variant="h6" sx={{ fontWeight: 700, color: headingColor }}>
          Аналитика транзакций
        </Typography>

        {/* Прицельные стили для analytics-контейнера и детей */}
        <Box
          sx={{
            ".analytics": {
              display: "flex",
              gap: 16,
              alignItems: "stretch",
              flexDirection: "row", // по умолчанию ряд (md+)
            },
            ".analytics__left": { width: "66.6667%", minWidth: 0 },
            ".analytics__right": { width: "33.3333%", minWidth: 0 },

            // На узких — строго колонка, оба по 100%
            "@media (max-width:900px)": {
              ".analytics": { flexDirection: "column" },
              ".analytics__left, .analytics__right": { width: "100%" },
            },
          }}
        >
          <Box className="analytics">
            {/* Левый блок (график) */}
            <Box className="analytics__left">
              <Paper
                elevation={1}
                sx={{
                  p: 2,
                  display: "flex",
                  flexDirection: "column",
                  height: { xs: CARD_H_MOBILE, md: CARD_H_DESKTOP },
                }}
              >
                <Box sx={{ width: "100%", height: "100%", minWidth: 0 }}>
                  <TransactionsChart transactions={filteredTransactions} />
                </Box>
              </Paper>
            </Box>

            {/* Правый блок (диаграмма) */}
            <Box className="analytics__right">
              <Paper
                elevation={1}
                sx={{
                  p: 2,
                  display: "flex",
                  flexDirection: "column",
                  height: { xs: CARD_H_MOBILE, md: CARD_H_DESKTOP },
                }}
              >
                <Box sx={{ width: "100%", height: "100%", minWidth: 0 }}>
                  <ExpensesPieChart transactions={filteredTransactions} />
                </Box>
              </Paper>
            </Box>
          </Box>
        </Box>
      </Stack>

      {/* Таблица */}
      <Card sx={{ p: 2 }}>
        <Typography variant="h6" sx={{ mb: 1.5, color: headingColor, fontWeight: 600 }}>
          История транзакций
        </Typography>
        <TransactionsTable
          transactions={filteredTransactions}
          selectedType={selectedType}
          setSelectedType={setSelectedType}
          selectedCategory={selectedCategory}
          setSelectedCategory={setSelectedCategory}
        />
      </Card>
    </Stack>
  );
}
