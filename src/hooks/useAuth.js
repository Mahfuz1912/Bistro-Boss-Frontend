import { useContext } from "react";
import { authContext } from "../component/AuthProvider/AuthProvider";

/**
 * Custom hook to access authentication context
 * @returns {Object} Auth context with user, loading, and auth methods
 * @throws {Error} If used outside of AuthProvider
 */
export const useAuth = () => {
  const context = useContext(authContext);

  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }

  return context;
};

export default useAuth;
