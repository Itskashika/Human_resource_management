import { useEffect } from "react";
import authService from "../../appwrite/authService";

function ClearSession() {
  useEffect(() => {
    async function clear() {
      try {
        await authService.logout();
        alert("Session cleared successfully!");
      } catch (error) {
        console.log(error);
        alert("No active session found");
      }
    }

    clear();
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center">
      <h1 className="text-2xl font-bold">Clearing Session...</h1>
    </div>
  );
}

export default ClearSession;