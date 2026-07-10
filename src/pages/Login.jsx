import { useForm } from "react-hook-form";
// import { supabase } from "../supabaseClient";
// import supabase from "../supabaseClient";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const [error, setError] = useState("");
  const { login } = useAuth();

  // const onSubmit = async ({ email, password }) => {
  //   const { error } = await supabase.auth.signInWithPassword({
  //     email,
  //     password,
  //   });
  //   if (error) setError(error.message);
  // };

  // using AuthContext :-

  const onSubmit = (formData) => {
    const { email, password } = formData;
    const { error } = login(email, password);
    // const res = await login(email, password);
    // if (res) {
    //   alert("User name or password is wrong");
    //   return;
    // }
    if (error) {
      setError(error.message);
      alert("Wrong user Credentials");
    }

    // if (error) throw error;
  };

  return (
    <div style={{ maxWidth: 300, margin: "20px auto", textAlign: "center" }}>
      <h2 className="w-100">Login</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="p-3 m-1">
        <input
          type="email"
          placeholder="Email"
          {...register("email", { required: "Email is required" })}
          // className="form-control mb-2"
          className="form-control form-control-sm m-1"
        />
        {errors.email && <p className="text-danger">{errors.email.message}</p>}

        <input
          type="password"
          placeholder="Password"
          {...register("password", { required: "Password is required" })}
          // className="form-control mb-2"
          className="form-control form-control-sm m-1"
        />
        {errors.password && (
          <p className="text-danger">{errors.password.message}</p>
        )}

        <button type="submit" className="btn btn-primary btn-sm w-100 m-1">
          Login
        </button>
      </form>
      {error && <p className="text-danger mt-2">{error}</p>}
    </div>
  );
}
