import React from "react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { Transaction } from "../../api/transactions";
import { Typography, Box, Stack } from "@mui/material";
import { useTheme, alpha } from "@mui/material/styles";

interface ExpensesPieChartProps {
  transactions: Transaction[];
}

export default function ExpensesPieChart({ transactions }: ExpensesPieChartProps) {
  const theme = useTheme();

  const COLORS =
    theme.palette.mode === "light"
      ? [
          theme.palette.primary.main,
          theme.palette.primary.light,
          "#b39ddb",
          "#d1c4e9",
          "#512da8",
          "#673ab7",
        ]
      : [
          alpha(theme.palette.primary.main, 0.9),
          alpha(theme.palette.primary.light, 0.9),
          "#8e8aa8",
          "#6a6780",
          "#9a8fff",
          "#7d72d9",
        ];

  const data = transactions
    .filter((t) => t.type === "расход")
    .reduce((acc: { name: string; value: number }[], t) => {
      const found = acc.find((item) => item.name === t.category);
      if (found) found.value += t.amount;
      else acc.push({ name: t.category, value: t.amount });
      return acc;
    }, []);

  const totalExpenses = data.reduce((sum, item) => sum + item.value, 0);

  if (!data.length) {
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
              ? "0 4px 20px rgba(107, 75, 207, 0.1)"
              : "0 6px 16px rgba(0,0,0,0.6)",
          p: 2,
        }}
      >
        <Typography color="text.secondary">Нет данных о расходах</Typography>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: { xs: "column", md: "row" },
        gap: 2,
        backgroundColor: theme.palette.background.paper,
        borderRadius: 3,
        boxShadow:
          theme.palette.mode === "light"
            ? "0 2px 10px rgba(96, 69, 184, 0.25)"
            : "0 2px 12px rgba(0,0,0,0.6)",
        p: 2,
        transition: "all 0.3s ease",
        "&:hover": {
          transform: "translateY(-2px)",
          boxShadow:
            theme.palette.mode === "light"
              ? "0 4px 18px rgba(96, 69, 184, 0.25)"
              : "0 6px 16px rgba(0,0,0,0.7)",
        },
        minWidth: 0,
      }}
    >
      {/* Список категорий */}
      <Stack spacing={1} sx={{ minWidth: { xs: "auto", md: 120 }, justifyContent: "center", minHeight: 0 }}>
        {data.map((entry, index) => (
          <Box key={entry.name} sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Box
              sx={{
                width: 16,
                height: 16,
                borderRadius: "50%",
                backgroundColor: COLORS[index % COLORS.length],
              }}
            />
            <Typography sx={{ fontSize: 14, color: theme.palette.text.primary }}>
              {entry.name}
            </Typography>
          </Box>
        ))}
      </Stack>

      {/* Диаграмма */}
      <Box
        sx={{
          flex: 1,
          minWidth: 0,
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              innerRadius="54%"
              outerRadius="80%"
              stroke={theme.palette.background.paper}
              cornerRadius={8}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value: number) => `-${value.toLocaleString()} ₽`}
              contentStyle={{
                backgroundColor: theme.palette.background.paper,
                border: `1px solid ${theme.palette.divider}`,
                borderRadius: 6,
                color: theme.palette.text.primary,
                fontWeight: 500,
                boxShadow:
                  theme.palette.mode === "light"
                    ? "0 4px 10px rgba(123, 92, 247, 0.15)"
                    : "0 6px 14px rgba(0,0,0,0.6)",
              }}
            />
          </PieChart>
        </ResponsiveContainer>

        {/* Центр круга */}
        <Box
          sx={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            textAlign: "center",
            maxWidth: "90%",
          }}
        >
          <Typography variant="subtitle2" sx={{ color: alpha(theme.palette.primary.main, 0.7), fontWeight: 500, fontSize: 14 }}>
            Итого расходов
          </Typography>
          <Typography variant="h6" sx={{ color: theme.palette.text.primary, fontWeight: 700, fontSize: 18 }}>
            -{totalExpenses.toLocaleString()} ₽
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}
