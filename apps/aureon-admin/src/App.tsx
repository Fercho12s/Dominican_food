import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "@/components/theme-provider";
import { AiAssistantProvider } from "@/context/ai-assistant-context";
import { Layout } from "@/components/layout";
import { AiAssistantFAB, AiAssistantPanel } from "@/components/ai-assistant";
import { AuthGate } from "@/components/auth-gate";
import NotFound from "@/pages/not-found";

import Dashboard from "@/pages/dashboard";
import Menu from "@/pages/menu";
import Orders from "@/pages/orders";
import Analytics from "@/pages/analytics";
import Assistant from "@/pages/assistant";
import Login from "@/pages/login";
import Signup from "@/pages/signup";
import ProductTypes from "@/pages/product-types";
import Ingredients from "@/pages/ingredients";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: (failureCount, error: any) => {
        if (error?.status === 401) {
          localStorage.removeItem("aureon_token");
          localStorage.removeItem("aureon_refresh_token");
          window.location.href = "/login";
          return false;
        }
        return failureCount < 3;
      },
    },
  },
});

function Router() {
  return (
    <Switch>
      <Route path="/login" component={Login} />
      <Route path="/signup" component={Signup} />
      
      <Route path="/:rest*">
        <AuthGate>
          <Layout>
            <Switch>
              <Route path="/" component={Dashboard} />
              <Route path="/menu" component={Menu} />
              <Route path="/types" component={ProductTypes} />
              <Route path="/ingredients" component={Ingredients} />
              <Route path="/orders" component={Orders} />
              <Route path="/analytics" component={Analytics} />
              <Route path="/assistant" component={Assistant} />
              <Route component={NotFound} />
            </Switch>
          </Layout>
          <AiAssistantFAB />
          <AiAssistantPanel />
        </AuthGate>
      </Route>
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider defaultTheme="light" storageKey="aureon-theme">
        <AiAssistantProvider>
          <TooltipProvider>
            <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
              <Router />
            </WouterRouter>
            <Toaster richColors position="top-right" />
          </TooltipProvider>
        </AiAssistantProvider>
      </ThemeProvider>
    </QueryClientProvider>
  );
}

export default App;
