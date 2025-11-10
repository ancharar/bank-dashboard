import React, { useContext } from "react";
import CssBaseline from "@mui/material/CssBaseline";
import Box from "@mui/material/Box";
import Toolbar from "@mui/material/Toolbar";
import AppBar from "@mui/material/AppBar";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import { alpha, styled, useTheme } from "@mui/material/styles";
import Badge from "@mui/material/Badge";
import NotificationsIcon from "@mui/icons-material/Notifications";
import AccountCircle from "@mui/icons-material/AccountCircle";
import MenuIcon from "@mui/icons-material/Menu";
import SearchIcon from "@mui/icons-material/Search";
import InputBase from "@mui/material/InputBase";
import SideMenu from "./SideMenu";
import useMediaQuery from "@mui/material/useMediaQuery";
import Button from "@mui/material/Button";
import Divider from "@mui/material/Divider";
import KeyboardArrowDownIcon from "@mui/icons-material/KeyboardArrowDown";

// ⬇️ контекст темы
import { ThemeContext } from "../../theme/ThemeContext";

const Search = styled("div")(({ theme }) => ({
  position: "relative",
  borderRadius: 12,
  backgroundColor: theme.palette.background.paper,
  width: 275,
  height: 40,
  display: "flex",
  alignItems: "center",
  padding: "0 12px",
  boxShadow:
    theme.palette.mode === "light"
      ? "0 2px 8px rgba(107, 75, 207, 0.25)"
      : "0 2px 8px rgba(0,0,0,0.4)",
  transition: "all 0.2s ease",
  "&:hover": {
    backgroundColor:
      theme.palette.mode === "light"
        ? alpha(theme.palette.background.paper, 0.9)
        : alpha(theme.palette.background.paper, 0.95),
    boxShadow:
      theme.palette.mode === "light"
        ? "0 4px 12px rgba(107, 75, 207, 0.3)"
        : "0 4px 12px rgba(0,0,0,0.5)",
  },
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
  color: theme.palette.text.primary,
  width: "100%",
  fontSize: "0.9rem",
  fontWeight: 500,
  "& input::placeholder": {
    color:
      theme.palette.mode === "light"
        ? "rgba(96,69,184,0.45)"
        : alpha(theme.palette.text.primary, 0.5),
    opacity: 1,
  },
}));

interface DashboardLayoutProps {
  children?: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const drawerWidth = 260;
  const theme = useTheme();
  const isMdUp = useMediaQuery(theme.breakpoints.up("md"));

  // тема из контекста
  const { mode, toggleTheme } = useContext(ThemeContext);

  // одно состояние: на mobile открывает temporary; на desktop — раскрывает permanent
  const [navOpen, setNavOpen] = React.useState(false);
  const toggleNav = () => setNavOpen((p) => !p);

  const appBg =
    theme.palette.mode === "light"
      ? "linear-gradient(180deg, #f9f8ff, #efeaff)"
      : "linear-gradient(180deg, #0e0e14, #161625)";

  // ⬇️ ГЛАВНОЕ ИЗМЕНЕНИЕ: фон AppBar в светлой теме = как в боковом меню из запроса
  const barBg =
    theme.palette.mode === "light"
      ? "linear-gradient(135deg, #f3f0ff, #e9e3ff)"
      : theme.palette.background.paper;

  const primary = theme.palette.primary.main;

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        background: appBg,
      }}
    >
      <CssBaseline />

      {/* AppBar — всегда 100% ширины и всегда поверх Drawer */}
      <AppBar
        position="fixed"
        elevation={0}
        sx={{
          width: "100%",
          ml: 0,
          zIndex: (t) => t.zIndex.modal + 1, // выше любого Drawer/Modal
          background: barBg,
          boxShadow:
            theme.palette.mode === "light"
              ? "0 2px 8px rgba(107, 75, 207, 0.25)"
              : "0 2px 16px rgba(0,0,0,0.6)",
          px: { xs: 1.5, md: 3 },
          py: 1,
        }}
      >
        <Toolbar
          disableGutters
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
            width: "100%",
          }}
        >
          {/* Левая часть: меню + лого + поиск вплотную */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: 2,
              minWidth: 0,
              flex: { xs: "1 1 auto", md: "0 1 auto" },
            }}
          >
            <IconButton
              color="inherit"
              edge="start"
              onClick={toggleNav}
              sx={{
                width: 42,
                height: 42,
                backgroundColor: theme.palette.background.paper,
                boxShadow:
                  theme.palette.mode === "light"
                    ? "0 2px 6px rgba(107, 75, 207, 0.25)"
                    : "0 2px 8px rgba(0,0,0,0.5)",
                "&:hover": {
                  backgroundColor: alpha(theme.palette.background.paper, 0.9),
                },
                flexShrink: 0,
              }}
            >
              <MenuIcon sx={{ color: primary }} />
            </IconButton>

            <Typography
              variant="h6"
              noWrap
              sx={{
                fontWeight: 700,
                letterSpacing: 0.5,
                color: primary,
                flexShrink: 0,
              }}
            >
              BankPro
            </Typography>

            {/* Поиск — скрываем на совсем узких экранах */}
            <Box sx={{ display: { xs: "none", sm: "block" }, ml: { sm: 1 } }}>
              <Search>
                <SearchIcon sx={{ color: primary, fontSize: 20, mr: 1 }} />
                <StyledInputBase placeholder="Поиск..." />
              </Search>
            </Box>
          </Box>

          {/* Правая часть */}
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              gap: { xs: 1, md: 1.5 },
              minWidth: 0,
              flexShrink: 0,
            }}
          >
            <Button
              size="small"
              variant="text"
              endIcon={<KeyboardArrowDownIcon />}
              sx={{
                textTransform: "none",
                color: primary,
                fontWeight: 600,
                fontSize: { xs: 12, md: 14 },
                backgroundColor: theme.palette.background.paper,
                borderRadius: 2,
                px: 1.2,
                py: 0.6,
                boxShadow:
                  theme.palette.mode === "light"
                    ? "0 2px 6px rgba(107, 75, 207, 0.18)"
                    : "0 2px 8px rgba(0,0,0,0.5)",
                "&:hover": {
                  backgroundColor: alpha(theme.palette.background.paper, 0.9),
                },
                display: { xs: "none", sm: "inline-flex" },
              }}
            >
              Этот месяц
            </Button>

            <Button
              variant="contained"
              size="small"
              sx={{
                textTransform: "none",
                fontWeight: 700,
                backgroundColor: primary,
                "&:hover": { backgroundColor: alpha(primary, 0.9) },
                borderRadius: 2,
                px: 1.4,
                py: 0.6,
                boxShadow:
                  theme.palette.mode === "light"
                    ? "0 3px 10px rgba(107, 75, 207, 0.25)"
                    : "0 3px 12px rgba(0,0,0,0.6)",
                display: { xs: "none", sm: "inline-flex" },
              }}
            >
              Добавить
            </Button>

            <Divider
              orientation="vertical"
              flexItem
              sx={{
                display: { xs: "none", sm: "block" },
                mx: 0.5,
                borderColor:
                  theme.palette.mode === "light"
                    ? "rgba(107, 75, 207, 0.25)"
                    : "rgba(255,255,255,0.12)",
              }}
            />

            <IconButton
              sx={{
                backgroundColor: theme.palette.background.paper,
                width: 40,
                height: 40,
                borderRadius: "50%",
                boxShadow:
                  theme.palette.mode === "light"
                    ? "0 2px 8px rgba(107, 75, 207, 0.25)"
                    : "0 2px 10px rgba(0,0,0,0.6)",
                "&:hover": {
                  backgroundColor: alpha(theme.palette.background.paper, 0.9),
                  transform: "translateY(-2px)",
                },
              }}
            >
              <Badge badgeContent={3} color="error">
                <NotificationsIcon sx={{ color: primary }} />
              </Badge>
            </IconButton>

            <IconButton
              sx={{
                backgroundColor: theme.palette.background.paper,
                width: 40,
                height: 40,
                borderRadius: "50%",
                boxShadow:
                  theme.palette.mode === "light"
                    ? "0 2px 8px rgba(107, 75, 207, 0.25)"
                    : "0 2px 10px rgba(0,0,0,0.6)",
                "&:hover": {
                  backgroundColor: alpha(theme.palette.background.paper, 0.9),
                  transform: "translateY(-2px)",
                },
              }}
            >
              <AccountCircle sx={{ color: primary }} />
            </IconButton>
          </Box>
        </Toolbar>
      </AppBar>

      {/* Боковое меню */}
      <SideMenu
        mobileOpen={!isMdUp && navOpen}
        desktopOpen={isMdUp && navOpen}
        onClose={toggleNav}
        drawerWidth={drawerWidth}
        mode={mode}
        onToggleTheme={toggleTheme}
      />

      {/* Основной контент */}
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          mt: 10,
          ml: { xs: 0, md: navOpen ? `${drawerWidth}px` : 0 },
          transition: "margin-left 0.25s ease",
          p: { xs: 1.25, md: 3 },
          overflowX: "hidden",
        }}
      >
        {children}
      </Box>
    </Box>
  );
}
