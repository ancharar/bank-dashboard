import React from "react";
import Drawer from "@mui/material/Drawer";
import Box from "@mui/material/Box";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import DashboardIcon from "@mui/icons-material/Dashboard";
import AccountBalanceWalletIcon from "@mui/icons-material/AccountBalanceWallet";
import ShowChartIcon from "@mui/icons-material/ShowChart";
import ReceiptIcon from "@mui/icons-material/Receipt";
import SettingsIcon from "@mui/icons-material/Settings";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";
import LogoutIcon from "@mui/icons-material/Logout";
import LightModeIcon from "@mui/icons-material/LightMode";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Divider from "@mui/material/Divider";
import Tooltip from "@mui/material/Tooltip";
import { useTheme, alpha } from "@mui/material/styles";

interface SideMenuProps {
  mobileOpen: boolean;          // temporary (mobile)
  desktopOpen: boolean;         // permanent (desktop)
  onClose?: () => void;
  drawerWidth?: number;

  mode?: "light" | "dark";
  onToggleTheme?: () => void;
}

export default function SideMenu({
  mobileOpen,
  desktopOpen,
  onClose,
  drawerWidth = 260,
  mode = "light",
  onToggleTheme,
}: SideMenuProps) {
  const [activeIndex, setActiveIndex] = React.useState(0);
  const theme = useTheme();

  const primary = theme.palette.primary.main;
  const textPrimary = theme.palette.text.primary;

  // фоны под темы
  const drawerBg =
    theme.palette.mode === "light"
      ? "linear-gradient(180deg, #f3f0ff, #e9e3ff)"
      : `linear-gradient(180deg, ${alpha("#1e1e2f", 0.98)}, ${alpha("#171726", 0.98)})`;

  const activeBg =
    theme.palette.mode === "light"
      ? "linear-gradient(135deg, #baa8f498, #7c6af481)"
      : alpha(primary, 0.18);

  const baseItemSx = {
    borderRadius: 2,
    mb: 1,
    mx: 1,
    transition: "all 0.25s ease",
    "&:hover": {
      background:
        theme.palette.mode === "light" ? activeBg : alpha(primary, 0.25),
      transform: "translateX(4px)",
    },
    cursor: "pointer",
  } as const;

  // Верхнее меню
  const topItems = [
    { text: "Dashboard", icon: <DashboardIcon /> },
    { text: "Баланс", icon: <AccountBalanceWalletIcon /> },
    { text: "Транзакции", icon: <ReceiptIcon /> },
    { text: "Графики", icon: <ShowChartIcon /> },
    { text: "Настройки", icon: <SettingsIcon /> },
  ];

  const renderTopMenu = (isMobile = false) =>
    topItems.map((item, index) => (
      <ListItem
        key={item.text}
        onClick={() => {
          setActiveIndex(index);
          if (isMobile) onClose?.();
          // TODO: навигация
        }}
        sx={{
          ...baseItemSx,
          background: activeIndex === index ? activeBg : "transparent",
        }}
      >
        <ListItemIcon sx={{ color: primary }}>{item.icon}</ListItemIcon>
        <ListItemText
          primary={item.text}
          primaryTypographyProps={{ sx: { fontWeight: 500, color: textPrimary } }}
        />
      </ListItem>
    ));

  const dividerColor =
    theme.palette.mode === "light"
      ? "rgba(69,54,167,0.15)"
      : "rgba(255,255,255,0.12)";

  const themeTileBg =
    theme.palette.mode === "light"
      ? "rgba(255,255,255,0.6)"
      : alpha("#000", 0.25);

  const iconTileBg = theme.palette.background.paper;

  const drawerPaperCommon = {
    position: "fixed" as const,
    top: 0,
    left: 0,
    bottom: 0,
    width: desktopOpen ? drawerWidth : 0,
    overflow: "hidden",
    boxSizing: "border-box" as const,
    background: drawerBg,
    borderRight: "none",
    boxShadow:
      theme.palette.mode === "light"
        ? "8px 0 24px rgba(0,0,0,0.08)"
        : "12px 0 24px rgba(0,0,0,0.5)",
    transition: "width 0.25s ease",
  };

  const drawerContent = (isMobile = false) => (
    <Box
      sx={{
        px: 1.5,
        pt: 12, // отступ под AppBar
        display: "flex",
        flexDirection: "column",
        minHeight: "100%",
      }}
    >
      {/* Верхнее меню */}
      <List sx={{ pb: 0 }}>{renderTopMenu(isMobile)}</List>

      {/* отступ */}
      <Divider sx={{ mx: 1.5, my: 1.5, borderColor: dividerColor }} />

      {/* Помощь и Выйти — как пункты меню */}
      <List sx={{ pt: 0, pb: 0 }}>
        <ListItem
          onClick={() => {
            if (isMobile) onClose?.();
            // TODO: открыть модалку/страницу помощи
          }}
          sx={baseItemSx}
        >
          <ListItemIcon sx={{ color: primary }}>
            <HelpOutlineIcon />
          </ListItemIcon>
          <ListItemText
            primary="Помощь"
            primaryTypographyProps={{ sx: { fontWeight: 500, color: textPrimary } }}
          />
        </ListItem>

        <ListItem
          onClick={() => {
            if (isMobile) onClose?.();
            // TODO: обработчик выхода
          }}
          sx={baseItemSx}
        >
          <ListItemIcon sx={{ color: theme.palette.error.main }}>
            <LogoutIcon />
          </ListItemIcon>
          <ListItemText
            primary="Выйти"
            primaryTypographyProps={{
              sx: { fontWeight: 600, color: theme.palette.error.main },
            }}
          />
        </ListItem>
      </List>

      {/* ещё отступ */}
      <Divider sx={{ mx: 1.5, my: 1.5, borderColor: dividerColor }} />

      {/* Переключатель темы — внизу */}
      <Box sx={{ mt: "auto", pb: 2, px: 1 }}>
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 1,
            p: 1,
            borderRadius: 2,
            background: themeTileBg,
            boxShadow:
              theme.palette.mode === "light"
                ? "inset 0 0 0 1px rgba(69,54,167,0.08)"
                : "inset 0 0 0 1px rgba(255,255,255,0.08)",
          }}
        >
          <Typography sx={{ color: textPrimary, fontWeight: 600, fontSize: 14 }}>
            Тема
          </Typography>

          <Tooltip title={mode === "light" ? "Светлая" : "Тёмная"} arrow>
            <IconButton
              onClick={onToggleTheme}
              sx={{
                backgroundColor: iconTileBg,
                borderRadius: 2,
                width: 42,
                height: 42,
                boxShadow:
                  theme.palette.mode === "light"
                    ? "0 2px 6px rgba(107, 75, 207, 0.18)"
                    : "0 2px 10px rgba(0,0,0,0.5)",
                "&:hover": { backgroundColor: alpha(iconTileBg, 0.9) },
              }}
            >
              {mode === "light" ? (
                <LightModeIcon sx={{ color: primary }} />
              ) : (
                <DarkModeIcon sx={{ color: primary }} />
              )}
            </IconButton>
          </Tooltip>
        </Box>
      </Box>
    </Box>
  );

  return (
    <>
      {/* PERMANENT — desktop */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", md: "block" },
          "& .MuiDrawer-paper": drawerPaperCommon,
        }}
        open
      >
        <Box
          sx={{
            width: drawerWidth,
            visibility: desktopOpen ? "visible" : "hidden",
            height: "100%",
          }}
        >
          {drawerContent(false)}
        </Box>
      </Drawer>

      {/* TEMPORARY — mobile */}
      <Drawer
        variant="temporary"
        anchor="left"
        open={mobileOpen}
        onClose={onClose}
        ModalProps={{
          keepMounted: true,
          disableScrollLock: true,
          BackdropProps: {
            sx: {
              backgroundColor:
                theme.palette.mode === "light"
                  ? "rgba(0,0,0,0.25)"
                  : "rgba(0,0,0,0.5)",
            },
          },
        }}
        sx={{ display: { xs: "block", md: "none" } }}
        PaperProps={{
          sx: {
            width: drawerWidth,
            boxSizing: "border-box",
            background: drawerBg,
            overflow: "hidden",
            boxShadow:
              theme.palette.mode === "light"
                ? "8px 0 24px rgba(0,0,0,0.12)"
                : "12px 0 28px rgba(0,0,0,0.65)",
          },
        }}
      >
        {drawerContent(true)}
      </Drawer>
    </>
  );
}
