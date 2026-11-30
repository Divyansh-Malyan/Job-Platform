import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./api/queries";
import useUserStore from "./store/userStore";

useUserStore.subscribe((next, previous) => {
  if (next.user?.id !== previous.user?.id) queryClient.removeQueries({ queryKey: ["account"] });
});

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}><App /></QueryClientProvider>
  </StrictMode>,
)
