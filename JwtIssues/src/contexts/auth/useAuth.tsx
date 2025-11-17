import { useContext } from "react";
import { AuthContext } from "./AuthContext";

export const useAuth = () => {
  const authContext = useContext(AuthContext);

  if (!authContext) {
    throw new Error("No context exist");
  }

  return authContext;
};
