import React, { createContext, useState, useEffect, ReactNode } from "react";
import { CustomerSession } from "../types/index";
import { mockCustomers } from "../mock-data/customer-data";

interface CustomerAuthContextType {
  currentUser: CustomerSession | null;
  isLoggedIn: boolean;
  login: (meterNumber: string) => boolean;
  logout: () => void;
  error: string | null;
}

export const CustomerAuthContext = createContext<CustomerAuthContextType | undefined>(undefined);

interface CustomerAuthProviderProps {
  children: ReactNode;
}

export const CustomerAuthProvider: React.FC<CustomerAuthProviderProps> = ({ children }) => {
  const [currentUser, setCurrentUser] = useState<CustomerSession | null>(null);
  const [error, setError] = useState<string | null>(null);

  // Load user from localStorage on mount
  useEffect(() => {
    const storedUser = localStorage.getItem("bor_customer_session");
    if (storedUser) {
      try {
        const user = JSON.parse(storedUser);
        setCurrentUser(user);
      } catch (err) {
        localStorage.removeItem("bor_customer_session");
      }
    }
  }, []);

  const login = (meterNumber: string): boolean => {
    setError(null);

    // Find customer by meter number
    const customer = mockCustomers.find((c) => c.meterNumber === meterNumber.toUpperCase());

    if (!customer) {
      setError("Meter number not found. Please check and try again.");
      return false;
    }

    if (customer.status === "inactive") {
      setError("This account is inactive. Please contact support.");
      return false;
    }

    // Store in localStorage
    localStorage.setItem("bor_customer_session", JSON.stringify(customer));
    setCurrentUser(customer);
    setError(null);
    return true;
  };

  const logout = () => {
    localStorage.removeItem("bor_customer_session");
    setCurrentUser(null);
    setError(null);
  };

  return (
    <CustomerAuthContext.Provider
      value={{
        currentUser,
        isLoggedIn: !!currentUser,
        login,
        logout,
        error,
      }}
    >
      {children}
    </CustomerAuthContext.Provider>
  );
};

// Custom hook to use customer auth context
export const useCustomerAuth = () => {
  const context = React.useContext(CustomerAuthContext);
  if (!context) {
    throw new Error("useCustomerAuth must be used within CustomerAuthProvider");
  }
  return context;
};
