import React from "react";
import { Card, CardContent, Typography, Stack, Box } from "@mui/material";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import TrendingDownIcon from "@mui/icons-material/TrendingDown";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import { useTheme, alpha } from "@mui/material/styles";

interface BalanceCardProps {
  month: string;
  income: number;
  expenses: number;
}

export default function BalanceCard({ month, income, expenses }: BalanceCardProps) {
  const theme = useTheme();
  const balance = Math.floor(Math.random() * 40000) + 10000;

  const panelSx = {
    flex: 1,
    background: theme.palette.background.paper,
    borderRadius: 3,
    p: 2.5,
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
  } as const;

  const primary = theme.palette.primary.main;
  const textSoft =
    theme.palette.mode === "light"
      ? alpha(theme.palette.primary.main, 0.7)
      : alpha(theme.palette.primary.light, 0.7);

  return (
    <Card sx={{ background: "transparent", boxShadow: "none", borderRadius: 0 }}>
      <CardContent sx={{ p: 1 }}>
        <Stack direction={{ xs: "column", sm: "row" }} spacing={2} justifyContent="space-between">
          {/* Общий баланс */}
          <Box sx={panelSx}>
            <Stack direction="row" alignItems="center" spacing={1} mb={0.5}>
              <AccountBalanceWalletIcon sx={{ color: primary }} />
              <Typography variant="subtitle2" sx={{ color: textSoft }}>
                Общий баланс
              </Typography>
            </Stack>
            <Typography variant="h6" sx={{ color: theme.palette.text.primary, fontWeight: 700 }}>
              ${balance.toLocaleString()}
            </Typography>
            <Typography variant="caption" sx={{ color: theme.palette.text.secondary }}>
              на конец месяца
            </Typography>
          </Box>

          {/* Доходы */}
          <Box sx={panelSx}>
            <Stack direction="row" alignItems="center" spacing={1} mb={0.5}>
              <TrendingUpIcon sx={{ color: theme.palette.success.main }} />
              <Typography variant="subtitle2" sx={{ color: alpha(theme.palette.success.main, 0.8) }}>
                Доходы
              </Typography>
            </Stack>
            <Typography variant="h6" sx={{ color: theme.palette.success.main, fontWeight: 700 }}>
              +${income.toLocaleString()}
            </Typography>
            <Typography variant="caption" sx={{ color: alpha(theme.palette.success.main, 0.7) }}>
              за месяц
            </Typography>
          </Box>

          {/* Расходы */}
          <Box sx={panelSx}>
            <Stack direction="row" alignItems="center" spacing={1} mb={0.5}>
              <TrendingDownIcon sx={{ color: theme.palette.error.main }} />
              <Typography variant="subtitle2" sx={{ color: alpha(theme.palette.error.main, 0.75) }}>
                Расходы
              </Typography>
            </Stack>
            <Typography variant="h6" sx={{ color: theme.palette.error.main, fontWeight: 700 }}>
              -${expenses.toLocaleString()}
            </Typography>
            <Typography variant="caption" sx={{ color: alpha(theme.palette.error.main, 0.7) }}>
              фактические расходы
            </Typography>
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
}
