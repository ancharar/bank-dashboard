# Bank Dashboard

Финансовая панель для отображения трат, доходов и статистики по месяцам.

## Описание проекта

Bank Dashboard --- это веб-приложение для визуализации финансовых
операций: месячные сводки, таблицы транзакций и графики расходов.
Приложение разработано на React + TypeScript и использует Material UI и
Recharts для визуализации данных.

## Возможности

-   Месячные сводки доходов и расходов
-   Таблица транзакций
-   Фильтрация по категориям и типам
-   Графики транзакций
-   Навигационное меню и общий layout
-   Контекст темы (светлая/тёмная)

## Технологии

-   React
-   TypeScript
-   Material UI (MUI)
-   Recharts
-   Vite

## Структура проекта
    src/
    ├── api/
    │   ├── auth.ts
    │   └── transactions.ts
    │
    ├── components/
    │   ├── Dashboard/
    │   │   ├── BalanceCard.tsx
    │   │   ├── ExpensesPieChart.tsx
    │   │   ├── MonthlyDashboard.tsx
    │   │   ├── MonthlyDashboardView.tsx
    │   │   ├── TransactionsChart.tsx
    │   │   └── TransactionsTable.tsx
    │   │
    │   └── Layout/
    │       ├── DashboardLayout.tsx
    │       └── SideMenu.tsx
    │
    ├── store/
    │   └── userTransactionStore.ts
    │
    ├── theme/
    │   └── ThemeContext.tsx
    │
    ├── App.tsx
    └── main.tsx


## Установка и запуск

    npm install
    npm run dev
