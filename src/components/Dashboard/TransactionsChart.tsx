import React from "react";
import {
  LineChart, Line, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid, Legend, Area,
} from "recharts";
import { motion } from "framer-motion";
import { Transaction } from "../../api/transactions";
import { Box, Typography } from "@mui/material";
import { useTheme, alpha } from "@mui/material/styles";

interface TransactionsChartProps {
  transactions: Transaction[];
}

export default function TransactionsChart({ transactions }: TransactionsChartProps) {
  const theme = useTheme();

  if (!transactions.length) {
    return (
      <Box
        sx={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          backgroundColor: theme.palette.background.paper,
          borderRadius: 3,
          boxShadow:
            theme.palette.mode === "light"
              ? "0 2px 10px rgba(96, 69, 184, 0.25)"
              : "0 2px 12px rgba(0,0,0,0.6)",
          transition: "all 0.3s ease",
          "&:hover": {
            transform: "translateY(-2px)",
            boxShadow:
              theme.palette.mode === "light"
                ? "0 4px 18px rgba(96, 69, 184, 0.25)"
                : "0 6px 16px rgba(0,0,0,0.7)",
          },
          p: 2,
          minWidth: 0,
        }}
      >
        <Typography color="text.secondary">Нет данных для графика</Typography>
      </Box>
    );
  }

  const dates = Array.from(new Set(transactions.map((t) => t.date))).sort();

  const data = dates.map((date) => {
    const income = transactions
      .filter((t) => t.date === date && t.type === "доход")
      .reduce((acc, t) => acc + t.amount, 0);
    const expense = transactions
      .filter((t) => t.date === date && t.type === "расход")
      .reduce((acc, t) => acc + t.amount, 0);
    return { name: date, Доходы: income, Расходы: expense };
  });

  const incomeColor = theme.palette.primary.main;
  const expenseColor =
    theme.palette.mode === "light"
      ? alpha(theme.palette.primary.light, 0.9)
      : alpha(theme.palette.primary.main, 0.7);
  const gridColor = theme.palette.mode === "light" ? "rgba(123, 92, 247, 0.15)" : "rgba(255,255,255,0.08)";
  const axisColor = theme.palette.text.secondary;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      style={{ width: "100%", height: "100%", minWidth: 0 }}
    >
      <Box
        sx={{
          width: "100%",
          height: "100%",
          backgroundColor: theme.palette.background.paper,
          borderRadius: 3,
          boxShadow:
            theme.palette.mode === "light"
              ? "0 2px 10px rgba(96, 69, 184, 0.25)"
              : "0 2px 12px rgba(0,0,0,0.6)",
          transition: "all 0.3s ease",
          "&:hover": {
            transform: "translateY(-2px)",
            boxShadow:
              theme.palette.mode === "light"
                ? "0 4px 18px rgba(96, 69, 184, 0.25)"
                : "0 6px 16px rgba(0,0,0,0.7)",
          },
          p: 2,
          minWidth: 0,
        }}
      >
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data} margin={{ top: 20, right: 30, left: 10, bottom: 10 }}>
            <defs>
              <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={incomeColor} stopOpacity={0.5} />
                <stop offset="100%" stopColor={incomeColor} stopOpacity={0} />
              </linearGradient>
              <linearGradient id="colorExpense" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={expenseColor} stopOpacity={0.5} />
                <stop offset="100%" stopColor={expenseColor} stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid strokeDasharray="3 3" stroke={gridColor} />
            <XAxis dataKey="name" tick={{ fill: axisColor, fontSize: 12 }} tickLine={false} />
            <YAxis tick={{ fill: axisColor, fontSize: 12 }} tickLine={false} axisLine={{ stroke: gridColor }} />
            <Tooltip
              formatter={(value: number, name: string) =>
                name === "Доходы"
                  ? [`+${value.toLocaleString()} ₽`, "Доходы"]
                  : [`-${value.toLocaleString()} ₽`, "Расходы"]
              }
              contentStyle={{
                backgroundColor: theme.palette.background.paper,
                borderRadius: 10,
                border: `1px solid ${theme.palette.divider}`,
                boxShadow:
                  theme.palette.mode === "light"
                    ? "0 4px 10px rgba(123, 92, 247, 0.15)"
                    : "0 6px 14px rgba(0,0,0,0.6)",
                color: theme.palette.text.primary,
              }}
            />
            <Legend
              verticalAlign="top"
              height={30}
              wrapperStyle={{ color: theme.palette.text.primary, fontWeight: 500 }}
              iconType="circle"
            />

            <Area type="monotone" dataKey="Доходы" stroke="none" fill="url(#colorIncome)" isAnimationActive animationDuration={800} />
            <Area type="monotone" dataKey="Расходы" stroke="none" fill="url(#colorExpense)" isAnimationActive animationDuration={800} />

            <Line
              type="monotone"
              dataKey="Доходы"
              stroke={incomeColor}
              strokeWidth={3}
              dot={{ r: 5, fill: incomeColor, stroke: theme.palette.background.paper, strokeWidth: 2 }}
              activeDot={{ r: 7 }}
              isAnimationActive
              animationDuration={1000}
            />
            <Line
              type="monotone"
              dataKey="Расходы"
              stroke={expenseColor}
              strokeWidth={3}
              dot={{ r: 5, fill: expenseColor, stroke: theme.palette.background.paper, strokeWidth: 2 }}
              activeDot={{ r: 7 }}
              isAnimationActive
              animationDuration={1000}
            />
          </LineChart>
        </ResponsiveContainer>
      </Box>
    </motion.div>
  );
}
