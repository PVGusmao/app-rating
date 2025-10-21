"use client";

import { createContext, useContext, useState, ReactNode, useEffect } from "react";
import api from "../utils/api";

export interface User {
  id: string;
  name: string;
  nickname: string;
  email: string;
  password: string;
  createdAt: string; // ou Date se você for converter
  updatedAt: string; // ou Date
  ratingsGiven: Rating[];
  ratingsReceived: Rating[];
}

export interface Rating {
  id: string;
  score: number;
  comment?: string;
  createdAt: string; // ou Date
  fromUserId: string;
  toUserId: string;
  fromUser?: User; // opcional, se você quiser incluir dados do usuário que deu a nota
  toUser?: User;   // opcional, se você quiser incluir dados do usuário que recebeu a nota
}

interface UserContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  loadUser: () => Promise<void>;
  search: string;
  setSearch: React.Dispatch<React.SetStateAction<string>>;
}

const UserContext = createContext<UserContextType | undefined>(undefined);

export const UserProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [search, setSearch] = useState("");

  // Função para buscar dados do usuário logado
  const loadUser = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      const response = await api.get("/users/me", {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUser(response.data);
    } catch (err) {
      console.log("Erro ao carregar usuário:", err);
      setUser(null);
    }
  };

  useEffect(() => {
    loadUser();
  }, []);

  return (
    <UserContext.Provider value={{ user, setUser, loadUser, search, setSearch }}>
      {children}
    </UserContext.Provider>
  );
};

// Hook para usar o contexto facilmente
export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("useUser deve ser usado dentro de UserProvider");
  }
  return context;
};
