import { createContext, useContext, useEffect, useState } from "react";
// import { supabase } from "../supabaseClient";        // {supabase} is an error , write without {}
import supabase from "../supabaseClient";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [session, setSession] = useState(null);
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => setSession(data.session));
    const { data: subscription } = supabase.auth.onAuthStateChange((_, s) =>
      setSession(s)
    );
    return () => subscription.unsubscribe();
  }, []);

  const signIn = (credentials) => supabase.auth.signInWithPassword(credentials);

  // const onSubmit = async ({ email, password }) => {
  //   const { error } = await supabase.auth.signInWithPassword({
  //     email,
  //     password,
  //   });
  //   if (error) setError(error.message);
  // };

  const signOut = () => supabase.auth.signOut();

  return (
    <AuthContext.Provider value={{ session, signIn, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
