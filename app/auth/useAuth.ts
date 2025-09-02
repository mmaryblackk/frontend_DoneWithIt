import { useContext } from "react";
import AuthContext from "./context";
import { jwtDecode } from "jwt-decode";
import { IUser } from "../types/intefaces";
import authStorage from "./storage";

export default function useAuth() {
  const { user, setUser } = useContext(AuthContext);

  const logIn = (authToken: string) => {
    const user = jwtDecode<IUser>(authToken);
    setUser(user);
    authStorage.storeToken(authToken);
  };

  const logOut = () => {
    setUser(null);
    authStorage.removeToken();
  };

  return { user, logIn, logOut };
}
