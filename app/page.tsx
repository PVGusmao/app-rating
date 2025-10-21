"use client";

import { Button, Card, CardBody, Input, Link } from "@heroui/react";
import { motion } from "framer-motion";
import { useState } from "react";
import api from "./utils/api";
import { useRouter } from "next/navigation";
import { useUser } from "./context/userContext";
import SplashScreen from "./components/SplashScreen";

export default function Home() {
  const router = useRouter();
  const { setUser } = useUser();

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [showSplash, setShowSplash] = useState<boolean>(true);

  const [formData, setFormData] = useState<{
    email: string;
    password: string;
  }>({
    email: "",
    password: "",
  });

  function handleLogin() {
    if (!formData.email || !formData.password) {
      setError("Preencha todos os campos");
      return;
    }

    setLoading(true);
    
    api.post("/auth/login", formData)
      .then((response) => {
        localStorage.setItem("token", response.data.token);
        setUser(response.data.user);
        router.push("/screens/dashboard");
      })
      .catch((error) => {
        console.log(error);
        setError(error.response.data.error);
      })
      .finally(() => {
        setLoading(false);
      });
  }

  const handleSplashComplete = () => {
    setShowSplash(false);
  };
  
  return (
    <>
      {showSplash && <SplashScreen onComplete={handleSplashComplete} />}
      <main className="min-h-screen flex flex-col items-center justify-center bg-[#0D0D0D] text-white px-4 relative overflow-hidden">
      {/* Efeito de brilho dourado no fundo */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,215,0,0.08),transparent_70%)] pointer-events-none" />

      {/* Container central animado */}
      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md"
      >
        <Card className="backdrop-blur-lg bg-[#1C1C1C]/80 border border-[#2E2E2E] rounded-2xl shadow-[0_0_25px_rgba(255,215,0,0.1)]">
          <CardBody className="flex flex-col items-center p-8 space-y-6">
            {/* Logo / Título */}
            <motion.h1
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl font-bold text-[#FFD700] tracking-wide"
            >
              Rating
            </motion.h1>

            <p className="text-[#BDBDBD] text-center text-sm">
              A plataforma de reputação descentralizada — inspirada em liberdade,
              mérito e confiança.
            </p>

            <div className="w-full space-y-4 mt-4">
              <Input
                placeholder="Usuário"
                variant="bordered"
                color="primary"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="text-white"
                classNames={{
                  base: "border-1 p-2 rounded-md border-gray-500",
                  input: "text-[#F5F5F5] outline-none",
                  label: "text-[#BDBDBD]",
                }}
              />
              <Input
                variant="bordered"
                placeholder="Senha"
                type="password"
                color="primary"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                classNames={{
                  base: "border-1 p-2 rounded-md border-gray-500",
                  input: "text-[#F5F5F5] outline-none",
                  label: "text-[#BDBDBD]",
                }}
              />

              {error && (
                <p className="text-red-500 text-sm">{error}</p>
              )}

              {/* Botão Entrar */}
              <Button
                fullWidth
                className="bg-[#FFD700] text-[#0A0A0A] font-semibold rounded-xl py-2 cursor-pointer transition-all duration-300 hover:bg-[#e6c200] hover:scale-[1.03] active:scale-[0.98]"
                onPress={handleLogin}
                isLoading={loading}
                isDisabled={loading}
              >
                Entrar
              </Button>
            </div>

            <div className="text-sm text-[#BDBDBD] text-center pt-4">
              Ainda não tem conta?{" "}
              <Link
                className="text-[#3A86FF] hover:text-[#5EA1FF] hover:underline transition-all duration-300 cursor-pointer"
                onPress={() => router.push("/screens/register")}
              >
                Cadastre-se
              </Link>
            </div>
          </CardBody>
        </Card>

        <p className="text-center text-[#555] text-xs mt-8">
          © {new Date().getFullYear()} Rating — Todos os direitos reservados.
        </p>
      </motion.div>
    </main>
    </>
  );
}
