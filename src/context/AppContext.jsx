import React, { createContext, useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { dummyProperties } from "../assets/data";
import { useUser } from "@clerk/clerk-react";
import { apiFetch } from "../utils/api";

const AppContext = createContext();

export const AppContextProvider = ({ children }) => {
  const currency = import.meta.env.VITE_CURRENCY || "₹";
  const navigate = useNavigate();
  const [properties, setProperties] = useState([]);
  const { user } = useUser();
  const [showAgencyReg, setShowAgencyReg] = useState([]);

  const refreshProperties = async () => {
    try {
      const data = await apiFetch("/properties");
      setProperties(Array.isArray(data) ? data : []);
    } catch {
      // Keep app usable if backend is unavailable.
      setProperties(dummyProperties);
    }
  };

  useEffect(() => {
    refreshProperties();
  }, []);

  const value = {
    navigate,
    properties,
    currency,
    user,
    refreshProperties,
    showAgencyReg,
    setShowAgencyReg,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};

export const useAppContext = () => useContext(AppContext);
