import React, { Dispatch, SetStateAction, useRef, useState } from "react";
import {
  TableContainer,
  Table,
  TableHead,
  TableBody,
  TableCell,
  TableRow,
  Paper,
  Select,
  MenuItem,
  FormControl,
  Stack,
  Box,
  Button,
  Typography,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  useMediaQuery,
} from "@mui/material";
import { useTheme, styled, alpha } from "@mui/material/styles";
import FilterListIcon from "@mui/icons-material/FilterList";
import ArrowUpwardIcon from "@mui/icons-material/ArrowUpward";
import ArrowDownwardIcon from "@mui/icons-material/ArrowDownward";
import { Transaction } from "../../api/transactions";

interface TransactionsTableProps {
  transactions: Transaction[];
  selectedType: string;
  setSelectedType: Dispatch<SetStateAction<string>>;
  selectedCategory: string;
  setSelectedCategory: Dispatch<SetStateAction<string>>;
}

const ModernSelect = styled(Select)(({ theme }) => ({
  backgroundColor:
    theme.palette.mode === "light"
      ? alpha(theme.palette.primary.main, 0.06)
      : alpha("#fff", 0.06),
  borderRadius: 12,
  boxShadow:
    theme.palette.mode === "light"
      ? "0 2px 10px rgba(96, 69, 184, 0.25)"
      : "0 2px 12px rgba(0,0,0,0.6)",
  "& .MuiSelect-select": {
    color: theme.palette.primary.main,
    fontWeight: 500,
    padding: "8px 12px",
  },
  "& .MuiOutlinedInput-notchedOutline": {
    border: "none",
  },
}));

export default function TransactionsTable({
  transactions,
  selectedType,
  setSelectedType,
  selectedCategory,
  setSelectedCategory,
}: TransactionsTableProps) {
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("sm"));

  const categories = Array.from(new Set(transactions.map((t) => t.category)));

  const [sortAsc, setSortAsc] = useState(true);
  const [filterOpen, setFilterOpen] = useState(false);

  const dialogPaperRef = useRef<HTMLDivElement | null>(null);

  const toggleSort = () => setSortAsc((v) => !v);
  const handleClearFilters = () => {
    setSelectedType("");
    setSelectedCategory("");
  };

  const filteredTransactions = transactions
    .filter(
      (t) =>
        (selectedType === "" || t.type === selectedType) &&
        (selectedCategory === "" || t.category === selectedCategory)
    )
    .sort((a, b) =>
      sortAsc
        ? new Date(a.date).getTime() - new Date(b.date).getTime()
        : new Date(b.date).getTime() - new Date(a.date).getTime()
    );

  const menuProps = {
    PaperProps: { sx: { maxHeight: 260 } },
    disablePortal: false,
  } as const;

  const mobileDialogMenuProps = {
    PaperProps: { sx: { maxHeight: 260 } },
    disablePortal: true,
    container: () => dialogPaperRef.current as Element,
    anchorOrigin: { vertical: "bottom", horizontal: "left" } as const,
    transformOrigin: { vertical: "top", horizontal: "left" } as const,
    marginThreshold: 0,
  };

  const headBg =
    theme.palette.mode === "light"
      ? alpha(theme.palette.primary.main, 0.08)
      : alpha("#fff", 0.06);

  const rowHover =
    theme.palette.mode === "light"
      ? alpha(theme.palette.primary.main, 0.08)
      : "rgba(255,255,255,0.06)";

  return (
    <Stack spacing={3} sx={{ width: "100%" }}>
      {/* Фильтры */}
      {isSmallScreen ? (
        <Box sx={{ display: "flex", justifyContent: "flex-end" }}>
          <Button
            startIcon={<FilterListIcon />}
            onClick={() => setFilterOpen(true)}
            sx={{
              background: theme.palette.primary.main,
              color: theme.palette.primary.contrastText,
              borderRadius: 3,
              textTransform: "none",
              fontWeight: 600,
              boxShadow:
                theme.palette.mode === "light"
                  ? "0 3px 10px rgba(107, 75, 207, 0.3)"
                  : "0 3px 12px rgba(0,0,0,0.6)",
              "&:hover": { background: theme.palette.primary.dark },
            }}
          >
            Фильтры
          </Button>
        </Box>
      ) : (
        <Stack direction="row" spacing={2} sx={{ flexWrap: "wrap" }}>
          <FormControl size="small" sx={{ minWidth: 140 }}>
            <ModernSelect
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value as string)}
              displayEmpty
              MenuProps={menuProps}
            >
              <MenuItem value="">Все типы</MenuItem>
              <MenuItem value="доход">Доход</MenuItem>
              <MenuItem value="расход">Расход</MenuItem>
            </ModernSelect>
          </FormControl>

          <FormControl size="small" sx={{ minWidth: 140 }}>
            <ModernSelect
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value as string)}
              displayEmpty
              MenuProps={menuProps}
            >
              <MenuItem value="">Все категории</MenuItem>
              {categories.map((c) => (
                <MenuItem key={c} value={c}>
                  {c}
                </MenuItem>
              ))}
            </ModernSelect>
          </FormControl>

          <Button
            onClick={handleClearFilters}
            sx={{
              background: theme.palette.primary.main,
              color: theme.palette.primary.contrastText,
              borderRadius: 3,
              padding: "8px 16px",
              fontWeight: 600,
              textTransform: "none",
              boxShadow:
                theme.palette.mode === "light"
                  ? "0 3px 10px rgba(107, 75, 207, 0.3)"
                  : "0 3px 12px rgba(0,0,0,0.6)",
              "&:hover": { background: theme.palette.primary.dark },
            }}
          >
            Очистить
          </Button>
        </Stack>
      )}

      {/* Диалог фильтров (mobile) */}
      <Dialog
        open={filterOpen}
        onClose={() => setFilterOpen(false)}
        fullWidth
        PaperProps={{
          ref: dialogPaperRef,
          sx: {
            position: "fixed",
            left: 0,
            right: 0,
            bottom: 0,
            m: 0,
            borderRadius: "20px 20px 0 0",
            background: theme.palette.background.paper,
            boxShadow:
              theme.palette.mode === "light"
                ? "0 -4px 20px rgba(0,0,0,0.2)"
                : "0 -6px 18px rgba(0,0,0,0.6)",
            overflow: "visible",
          },
        }}
      >
        <DialogTitle sx={{ textAlign: "center", color: theme.palette.text.primary, fontWeight: 700 }}>
          Фильтры
        </DialogTitle>

        <DialogContent>
          <Stack spacing={2}>
            <FormControl fullWidth size="small">
              <ModernSelect
                value={selectedType}
                onChange={(e) => setSelectedType(e.target.value as string)}
                displayEmpty
                MenuProps={mobileDialogMenuProps}
              >
                <MenuItem value="">Все типы</MenuItem>
                <MenuItem value="доход">Доход</MenuItem>
                <MenuItem value="расход">Расход</MenuItem>
              </ModernSelect>
            </FormControl>

            <FormControl fullWidth size="small">
              <ModernSelect
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value as string)}
                displayEmpty
                MenuProps={mobileDialogMenuProps}
              >
                <MenuItem value="">Все категории</MenuItem>
                {categories.map((c) => (
                  <MenuItem key={c} value={c}>
                    {c}
                  </MenuItem>
                ))}
              </ModernSelect>
            </FormControl>

            <Button
              onClick={handleClearFilters}
              sx={{
                background: theme.palette.primary.main,
                color: theme.palette.primary.contrastText,
                borderRadius: 3,
                fontWeight: 600,
                textTransform: "none",
                boxShadow:
                  theme.palette.mode === "light"
                    ? "0 3px 10px rgba(107, 75, 207, 0.3)"
                    : "0 3px 12px rgba(0,0,0,0.6)",
                "&:hover": { background: theme.palette.primary.dark },
              }}
            >
              Очистить
            </Button>
          </Stack>
        </DialogContent>
      </Dialog>

      {/* Таблица */}
      <TableContainer
        component={Paper}
        sx={{
          width: "100%",
          borderRadius: 3,
          overflowX: "auto",
          boxShadow:
            theme.palette.mode === "light"
              ? "0 4px 12px rgba(107, 75, 207, 0.3)"
              : "0 4px 14px rgba(0,0,0,0.6)",
          backgroundColor: theme.palette.background.paper,
        }}
      >
        <Table sx={{ minWidth: 650 }}>
          <TableHead>
            <TableRow sx={{ backgroundColor: headBg }}>
              <TableCell>
                <Stack direction="row" alignItems="center" spacing={0.5}>
                  <Typography sx={{ color: theme.palette.primary.main, fontWeight: 600 }}>
                    Дата
                  </Typography>
                  <IconButton size="small" onClick={toggleSort} sx={{ color: theme.palette.primary.main }}>
                    {sortAsc ? <ArrowUpwardIcon fontSize="small" /> : <ArrowDownwardIcon fontSize="small" />}
                  </IconButton>
                </Stack>
              </TableCell>
              <TableCell sx={{ color: theme.palette.primary.main, fontWeight: 600 }}>Категория</TableCell>
              <TableCell sx={{ color: theme.palette.primary.main, fontWeight: 600 }}>Тип</TableCell>
              <TableCell sx={{ color: theme.palette.primary.main, fontWeight: 600 }}>Сумма</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {filteredTransactions.map((t) => (
              <TableRow key={t.id} hover sx={{ "&:hover": { backgroundColor: rowHover } }}>
                <TableCell sx={{ color: theme.palette.text.primary }}>{t.date}</TableCell>
                <TableCell sx={{ color: theme.palette.text.primary }}>{t.category}</TableCell>
                <TableCell sx={{ color: theme.palette.text.primary }}>
                  {t.type === "доход" ? "Доход" : "Расход"}
                </TableCell>
                <TableCell
                  sx={{
                    color: t.type === "расход" ? theme.palette.error.light : theme.palette.success.light,
                    fontWeight: 600,
                  }}
                >
                  {t.type === "расход" ? "-" : "+"}${t.amount.toLocaleString()}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </Stack>
  );
}
