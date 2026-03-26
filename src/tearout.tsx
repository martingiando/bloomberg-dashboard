import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { TearOutApp } from "./TearOutApp";
import "./index.css";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5000,
      refetchOnWindowFocus: false,
    },
  },
});

const params = new URLSearchParams(window.location.search);
const widgetId = params.get("widget") ?? "summary";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <TearOutApp widgetId={widgetId} />
    </QueryClientProvider>
  </StrictMode>
);
