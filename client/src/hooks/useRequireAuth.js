// hooks/useRequireAuth.js
// Use this hook wherever login is required before an action

import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export function useRequireAuth() {
  const { user } = useSelector((s) => s.auth);
  const navigate = useNavigate();

  // Returns true if logged in, false + redirect if not
  const requireAuth = (action) => {
    if (!user) {
      toast.error("Please login to continue!", {
        icon: "🔐",
        duration: 2500,
      });
      navigate("/login");
      return false;
    }
    if (action) action();
    return true;
  };

  return { user, requireAuth, isLoggedIn: !!user };
}