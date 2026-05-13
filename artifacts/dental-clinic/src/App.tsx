import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AnimatePresence, motion } from "framer-motion";
import { useLocation } from "wouter";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import Home from "@/pages/home";
import Services from "@/pages/services";
import Booking from "@/pages/booking";
import Gallery from "@/pages/gallery";
import NotFound from "@/pages/not-found";

const queryClient = new QueryClient();

function AnimatedRoute({ component: Component }: { component: () => JSX.Element }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -8 }}
      transition={{ duration: 0.25, ease: "easeInOut" }}
    >
      <Component />
    </motion.div>
  );
}

function Router() {
  const [location] = useLocation();

  return (
    <div className="flex flex-col min-h-screen">
      <Header />
      <div className="flex-1">
        <AnimatePresence mode="wait" initial={false}>
          <Switch location={location} key={location}>
            <Route path="/">
              {() => <AnimatedRoute component={Home} />}
            </Route>
            <Route path="/services">
              {() => <AnimatedRoute component={Services} />}
            </Route>
            <Route path="/booking">
              {() => <AnimatedRoute component={Booking} />}
            </Route>
            <Route path="/gallery">
              {() => <AnimatedRoute component={Gallery} />}
            </Route>
            <Route>
              {() => <AnimatedRoute component={NotFound} />}
            </Route>
          </Switch>
        </AnimatePresence>
      </div>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
