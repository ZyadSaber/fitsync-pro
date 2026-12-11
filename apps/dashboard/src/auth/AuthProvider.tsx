import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { useLocation, useNavigate } from "react-router";
import {
  apiRevalidate,
  apiSignIn,
  apiSignOut,
  apiSignUp,
  type AuthPayload,
  type AuthUser,
} from "@dashboard/lib/api";

interface AuthContextValue {
  user: AuthUser | null;
  /** True while the initial session restore is still in flight. */
  loading: boolean;
  signIn: (email: string, password: string) => Promise<{ home: string }>;
  signUp: (email: string, name: string, password: string) => Promise<{ home: string }>;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

const AUTH_ROUTES = ["/", "/sign-in"];

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  const location = useLocation();
  const initialPathname = useRef(location.pathname);

  useEffect(() => {
    let cancelled = false;

    async function revalidateSession() {
      try {
        const payload = await apiRevalidate();
        if (cancelled) return;

        const nextUser = payload?.user ?? null;
        setUser(nextUser);

        if (
          nextUser &&
          payload?.home &&
          AUTH_ROUTES.includes(initialPathname.current)
        ) {
          navigate(payload.home, { replace: true });
        }
      } catch (err) {
        if (cancelled) return;
        console.error("Session revalidation failed:", err);
        // Optionally keep existing user or set an error state instead of wiping session on transient errors
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    }

    void revalidateSession();

    return () => {
      cancelled = true;
    };
  }, [navigate]);

  const authenticate = async (request: () => Promise<AuthPayload>) => {
    const payload = await request();
    setUser(payload.user);
    return { home: payload.home };
  };

  const signIn = (email: string, password: string) =>
    authenticate(() => apiSignIn(email, password));

  const signUp = (email: string, name: string, password: string) =>
    authenticate(() => apiSignUp(email, name, password));

  const signOut = async () => {
    await apiSignOut();
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        signIn,
        signUp,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
