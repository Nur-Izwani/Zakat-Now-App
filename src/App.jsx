import { useState } from "react";
import Dashboard from "./Pages/Dashboard";
import UpdateNisabRate from "./Pages/UpdateNisabRate";
import "./App.css";

const INITIAL_HISTORY = [
  {
    id: "003",
    effectiveDate: "01/01/2026, 02:30 PM",
    goldPrice: 345.53,
    nisabValue: 29370.05,
    status: "Active",
    updatedBy: "Admin",
    active: true,
    year: "2026",
  },
  {
    id: "002",
    effectiveDate: "01/01/2025, 02:30 PM",
    goldPrice: 340.0,
    nisabValue: 28900.0,
    status: "Ended",
    updatedBy: "Admin",
    active: false,
    year: "2025",
  },
  {
    id: "001",
    effectiveDate: "01/01/2024, 02:30 PM",
    goldPrice: 320.0,
    nisabValue: 27200.0,
    status: "Ended",
    updatedBy: "Admin",
    active: false,
    year: "2024",
  },
];

const REGISTERED_USERS = [
  {
    id: "U001",
    name: "Nur Irdina",
    email: "irdina@gmail.com",
    status: "Active",
    registeredAt: "15/04/2026, 09:15 AM",
  },
  {
    id: "U002",
    name: "Ali Mart",
    email: "ali@gmail.com",
    status: "Active",
    registeredAt: "14/04/2026, 08:40 AM",
  },
  {
    id: "U003",
    name: "Siti Biz",
    email: "siti@gmail.com",
    status: "Pending",
    registeredAt: "14/04/2026, 07:50 AM",
  },
];

const CALCULATION_RECORDS = [
  {
    id: "CAL001",
    name: "Ali Mart",
    method: "Working Capital",
    amount: 500,
    createdAt: "15/04/2026, 08:50 AM",
    status: "Completed",
  },
  {
    id: "CAL002",
    name: "Aman Shop",
    method: "Net Profit",
    amount: 750,
    createdAt: "15/04/2026, 08:10 AM",
    status: "Updated",
  },
  {
    id: "CAL003",
    name: "Siti Biz",
    method: "Working Capital",
    amount: 300,
    createdAt: "14/04/2026, 05:30 PM",
    status: "Pending",
  },
];

const PAYMENT_RECORDS = [
  {
    id: "PAY001",
    name: "Ali Mart",
    gateway: "FPX",
    amount: 500,
    status: "Success",
    paidAt: "15/04/2026, 10:30 AM",
  },
  {
    id: "PAY002",
    name: "Siti Biz",
    gateway: "Card",
    amount: 300,
    status: "Pending",
    paidAt: "14/04/2026, 09:45 AM",
  },
  {
    id: "PAY003",
    name: "Aman Retail",
    gateway: "FPX",
    amount: 730,
    status: "Failed",
    paidAt: "13/04/2026, 04:30 PM",
  },
];

function App() {
  const [page, setPage] = useState("dashboard");

  const [currentNisab, setCurrentNisab] = useState({
    value: 29370.05,
    goldPrice: 345.53,
    year: "2026",
    prevValue: 28900.0,
  });

  const [history, setHistory] = useState(INITIAL_HISTORY);

  const latestNisabDate = history.length > 0 ? history[0].effectiveDate : "-";

  const handleUpdate = (newData) => {
    const now = new Date();
    const effectiveDate = `${now.toLocaleDateString("en-GB")}, ${now.toLocaleTimeString(
      "en-GB",
      {
        hour: "2-digit",
        minute: "2-digit",
      }
    )}`;

    const nextId = String(
      Math.max(...history.map((item) => Number(item.id)), 0) + 1
    ).padStart(3, "0");

    const newEntry = {
      id: nextId,
      effectiveDate,
      goldPrice: Number(newData.goldPrice),
      nisabValue: Number(newData.value),
      status: "Active",
      updatedBy: "Admin",
      active: true,
      year: newData.year,
    };

    const updatedHistory = [
      newEntry,
      ...history.map((item) => ({
        ...item,
        active: false,
        status: "Ended",
      })),
    ];

    setHistory(updatedHistory);

    setCurrentNisab({
      value: Number(newData.value),
      goldPrice: Number(newData.goldPrice),
      year: newData.year,
      prevValue: Number(currentNisab.value),
    });

    setPage("dashboard");
  };

  const handleDelete = (id) => {
    const filtered = history.filter((item) => item.id !== id);

    if (filtered.length === 0) {
      setHistory([]);
      setCurrentNisab({
        value: 0,
        goldPrice: 0,
        year: "2026",
        prevValue: 0,
      });
      return;
    }

    const normalized = filtered.map((item, index) => ({
      ...item,
      active: index === 0,
      status: index === 0 ? "Active" : "Ended",
    }));

    setHistory(normalized);

    setCurrentNisab({
      value: Number(normalized[0].nisabValue),
      goldPrice: Number(normalized[0].goldPrice),
      year: normalized[0].year,
      prevValue:
        normalized.length > 1
          ? Number(normalized[1].nisabValue)
          : Number(normalized[0].nisabValue),
    });
  };

  const successfulPayments = PAYMENT_RECORDS.filter(
    (item) => item.status === "Success"
  ).length;

  const pendingPayments = PAYMENT_RECORDS.filter(
    (item) => item.status === "Pending"
  ).length;

  const zakatThisYear = PAYMENT_RECORDS
    .filter((item) => item.status === "Success")
    .reduce((sum, item) => sum + item.amount, 0);

  const activities = [
    {
      id: 1,
      type: "success",
      title: "Ali Mart completed zakat payment",
      subtitle: "RM500.00 • 10:30 AM",
    },
    {
      id: 2,
      type: "user",
      title: "New user registered: Siti Biz",
      subtitle: "09:45 AM",
    },
    {
      id: 3,
      type: "calc",
      title: "Calculation updated for Aman Shop",
      subtitle: "08:50 AM",
    },
    {
      id: 4,
      type: "nisab",
      title: "Nisab value updated",
      subtitle: `RM${Number(currentNisab.value).toLocaleString(undefined, {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      })} • 08:00 AM`,
    },
    {
      id: 5,
      type: "failed",
      title: "Payment failed : Aman Retail",
      subtitle: "RM730.00 • Yesterday 4:30 PM",
    },
  ];

  return (
    <div className="app-shell">
      {page === "dashboard" && (
        <Dashboard
          currentNisab={currentNisab}
          currentNisabUpdatedAt={latestNisabDate}
          totalUsers={REGISTERED_USERS.length}
          zakatThisYear={zakatThisYear}
          successfulPayments={successfulPayments}
          pendingPayments={pendingPayments}
          users={REGISTERED_USERS}
          calculations={CALCULATION_RECORDS}
          payments={PAYMENT_RECORDS}
          activities={activities}
          onGoDashboard={() => setPage("dashboard")}
          onGoNisab={() => setPage("nisab")}
          onGoManageData={() => setPage("dashboard")}
        />
      )}

      {page === "nisab" && (
        <UpdateNisabRate
          data={currentNisab}
          history={history}
          onUpdate={handleUpdate}
          onDelete={handleDelete}
          onGoDashboard={() => setPage("dashboard")}
          onGoNisab={() => setPage("nisab")}
          onGoManageData={() => setPage("dashboard")}
        />
      )}
    </div>
  );
}

export default App;