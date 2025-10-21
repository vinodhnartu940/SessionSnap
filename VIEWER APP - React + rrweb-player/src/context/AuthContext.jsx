// // import { createContext, useContext, useEffect, useState } from "react";

import { createContext, useContext, useEffect, useState } from "react";
import api from "../api/axiosInstance";
import { ApiEndpoints } from "../api/apiendpoint";

// import {
//   createContext,
//   Dispatch,
//   ReactNode,
//   SetStateAction,
//   useContext,
//   useState,
// } from "react";

// // const AuthContext = createContext();

// // export function AuthProvider({ children }) {
// //   const [user, setUser] = useState(null);

// //   // Load user from token on app load
// //   useEffect(() => {
// //     const token = localStorage.getItem("token");
// //     if (token) {
// //       // Optional: validate or decode token
// //       setUser({ token }); // You can enhance this with actual user data
// //     }
// //   }, []);

// //   const login = (token) => {
// //     localStorage.setItem("token", token);
// //     setUser({ token });
// //   };

// //   const logout = () => {
// //     localStorage.removeItem("token");
// //     setUser(null);
// //   };

// //   return (
// //     <AuthContext.Provider value={{ user, login, logout }}>
// //       {children}
// //     </AuthContext.Provider>
// //   );
// // }

// // export const useAuth = () => useContext(AuthContext);

// // in context api have three steps
// // 1)Create a context its act as like middler like api it's may be variable , array, object etc

// export const AuthContext = createContext<{
//   accessToken: string | null;
//   setAccessToken: () => {};
// } | null>(null);

// //2.Provide means its send the data and update the data in the form of AuthProvider and you can send the data and update the data throught value attribute. This AuthContext provider uses in the where component data should send that component will wrap inside the this authcontextprovider.

// export const AuthProvider = ({ children }: { children: ReactNode }) => {
//   const [accessToken, setAccessToken] = useState<string | null>(null);

//   return (
//     <AuthContext.Provider value={{ accessToken, setAccessToken }}>
//       {children}
//     </AuthContext.Provider>
//   );
// };

// //consumer its concumes the data from context by using useContext() hook. what are the values in the value in provider you can get here.

// //  useContext(AuthContext);

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [accessToken, setAccessToken] = useState();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const refreshAccessToken = async () => {
      try {
        const res = await api.get(`${ApiEndpoints.Auth}/refresh`, {
          withCredentials: true,
        });
        setAccessToken(res.data.accessToken);
      } catch {
        setAccessToken(null);
      } finally {
        setLoading(false);
      }
    };

    refreshAccessToken();
  }, []);
  return (
    <AuthContext.Provider value={{ accessToken, setAccessToken }}>
      {children}
    </AuthContext.Provider>
  );
};
export const useAuth = () => useContext(AuthContext);
