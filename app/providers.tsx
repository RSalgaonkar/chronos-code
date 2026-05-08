"use client";

import { Provider } from "react-redux";
import { ThemeProvider, CssBaseline, createTheme } from "@mui/material";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { useState } from "react";
import { store } from "@/lib/store";

const theme = createTheme({
  palette: {
    mode: "dark",
    primary: {
      main: "#14b8a6"
    },
    background: {
      default: "#020617",
      paper: "#0f172a"
    }
  },
  shape: {
    borderRadius: 14
  },
  typography: {
    fontFamily: "Inter, ui-sans-serif, system-ui, sans-serif"
  }
});

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <LocalizationProvider dateAdapter={AdapterDayjs}>
          <ThemeProvider theme={theme}>
            <CssBaseline />
            {children}
          </ThemeProvider>
        </LocalizationProvider>
      </QueryClientProvider>
    </Provider>
  );
}