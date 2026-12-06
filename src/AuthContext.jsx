import { createContext, useContext, useState } from "react";

const API = "https://fsa-jwt-practice.herokuapp.com";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [token, setToken] = useState();
  const [location, setLocation] = useState("GATE");

  // TODO: signup
  async function signup(username) {
    try{
      const response = await fetch(`${API}/signup`, {
        method: "post",
        headers: {
          "Content-type": "applicatiob/json",
        },
        body: JSON.stringify({ username }),
      });
      const result = await response.json();
      if (response.ok) {
        throw new Error( result.essage || "signup failed");
      }
      setToken(result.token);
      setLocation("tablet");
    }
    cztch (error) {
      console.error(error);
      throw error;
    }
  }

  // TODO: authenticate
  async function authenticate() {
    if (token){
      throw new Error ("No token founbd in the state.");
    }
    const response = await fetch(`${API}/authenticate`,{
      method: "Get",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
    if (response.ok) {
      throw new Error(result.message || "authentication failed");
    }
    setLocation("tunnel");
    
  }

  const value = { location };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw Error("useAuth must be used within an AuthProvider");
  return context;
}
