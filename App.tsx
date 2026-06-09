import { AuthProvider } from "./contexts/AuthContext";
import { SubscriptionProvider } from "./contexts/SubscriptionContext";
import { ThemeProvider } from "./contexts/ThemeContext";
import { AppRouter } from "./components/AppRouter";

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <SubscriptionProvider>
          <AppRouter />
        </SubscriptionProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}