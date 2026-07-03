import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { Toaster } from '@/components/ui/toaster';
import { TooltipProvider } from '@/components/ui/tooltip';
import NotFound from '@/pages/not-found';
import { Route, Switch, Router as WouterRouter } from 'wouter';
import { ThemeProvider } from '@/components/theme-provider';
import { Navbar } from '@/components/layout/navbar';
import Home from '@/pages/home';
import Account from '@/pages/account';
import { useState } from 'react';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000,
    },
  },
});

function Router() {
  const [filter, setFilter] = useState<'ALL' | 'TIKTOK' | 'INSTAGRAM'>('ALL');

  return (
    <div className="flex min-h-screen flex-col bg-[#000000] text-[#fcfdff]">
      <Navbar filter={filter} setFilter={setFilter} />
      <div className="flex-1">
        <Switch>
          <Route path="/">
            <Home filter={filter} />
          </Route>
          <Route path="/account/:slug" component={Account} />
          <Route component={NotFound} />
        </Switch>
      </div>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, '')}>
            <Router />
          </WouterRouter>
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    </ThemeProvider>
  );
}

export default App;
