import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { api } from "../api";
import { unregisterPush } from "../lib/push";

const AuthContext = createContext(null);

// Remembers only *that* this browser was logged in (the session itself is an
// httpOnly cookie), so the home page knows whether to open on the public page
// or wait for the dashboard. Also read by the boot script in index.html.
const SESSION_HINT = "ne_session";

export function hasSessionHint() {
  try {
    return localStorage.getItem(SESSION_HINT) === "1";
  } catch {
    return false;
  }
}

function setSessionHint(on) {
  try {
    if (on) localStorage.setItem(SESSION_HINT, "1");
    else localStorage.removeItem(SESSION_HINT);
  } catch {
    /* ignore */
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const refresh = useCallback(async () => {
    try {
      const u = await api.me();
      setUser(u);
      setSessionHint(!!u);
    } catch (err) {
      setUser(null);
      if (err?.status === 401) setSessionHint(false);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const login = async (email, password) => {
    const u = await api.login(email, password);
    setUser(u);
    setSessionHint(true);
    return u;
  };

  const signup = async (name, email, password) => {
    const u = await api.signup(name, email, password);
    setUser(u);
    setSessionHint(true);
    return u;
  };

  const logout = async () => {
    await unregisterPush(); // stop notifying this phone for the account being left
    await api.logout();
    setUser(null);
    setSessionHint(false);
  };

  const deleteAccount = async (password) => {
    await api.deleteMyAccount(password);
    setUser(null);
    setSessionHint(false);
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout, refresh, deleteAccount }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
