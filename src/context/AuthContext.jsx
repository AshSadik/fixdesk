import { createContext, useContext, useEffect, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import supabase from "./supabaseClient";

import supabase from "../supabaseClient";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // const navigate = useNavigate();

  // Load user session on mount
  useEffect(() => {
    const getSession = async () => {
      const {
        data: { session },
      } = await supabase.auth.getSession();
      setUser(session?.user ?? null);
      setLoading(false);
    };

    getSession();

    // Listen for auth state changes
    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);

  const login = async (email, password) => {
    const { data, error } = await supabase.auth.signInWithPassword({
      // const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    // if (error) throw error;
    if (error) {
      console.error(error.message);
      alert(error.message);
    } else {
      console.log("Signed in:", data);
    }
  };

  const signup = async (email, password) => {
    const { error } = await supabase.auth.signUp({ email, password });
    if (error) throw error;
  };

  const logout = async () => {
    await supabase.auth.signOut();
  };

  // const logout = async () => {
  //   const { error } = await supabase.auth.signOut();
  //   if (error) {
  //     throw error;
  //   } else {
  //     // navigate("/login");
  //   }
  // };

  return (
    <AuthContext.Provider value={{ user, loading, login, signup, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
