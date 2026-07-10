// import { supabase } from "../supabaseClient";
import supabase from "../supabaseClient";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import ExcelUploader from "./ExcelUploader";

export default function Dashboard() {
  const navigate = useNavigate();
  const { logout } = useAuth();

  // const handleSignOut = async () => {
  //   const { error } = await supabase.auth.signOut();
  //   if (error) {
  //     throw error;
  //   } else {
  //     navigate("/login");
  //   }
  // };

  return (
    <>
      <div className="d-flex justify-content-between align-items-center m-1 p-1">
        <h1 className="h4 m-0">Dashboard</h1>
        <button onClick={logout} className="btn btn-danger btn-sm">
          {/* <button onClick={handleSignOut} className="btn btn-danger btn-sm"> */}
          Sign Out
        </button>
      </div>

      <div>
        <ExcelUploader />
      </div>
    </>
  );
}
