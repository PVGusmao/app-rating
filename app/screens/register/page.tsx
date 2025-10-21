"use client";

import { useState } from "react";
import { Button, Card, CardBody, Input, Link } from "@heroui/react";
import { motion } from "framer-motion";
import { useRouter } from "next/navigation";
import api from "../../utils/api"; // seu axios ou fetch configurado
import { useUser } from "@/app/context/userContext";

export default function Register() {
  const router = useRouter();
  const { setUser } = useUser();

  const [formData, setFormData] = useState({
    name: "",
    nickname: "",
    email: "",
    password: "",
  });

  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);

  const handleRegister = () => {
    setError(null);

    // Validação simples
    if (!formData.name || !formData.nickname || !formData.email || !formData.password) {
      setError("Preencha todos os campos");
      return;
    }

    setLoading(true);
;
    api.post("/auth/register", formData)
      .then((response) => {
        localStorage.setItem("token", response.data.user.token);

        api.get(`/users/${response.data.user.id}`)
          .then((response) => {
            setUser(response.data.user);
          })
          .catch((err) => {
            console.log(err);
            setError(err.response?.data?.error);
          });

        router.push("/screens/dashboard");
      })
      .catch((err) => {
        console.log(err);
        setError(err.response?.data?.error);
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-[#0D0D0D] text-white px-4 relative overflow-hidden">
      {/* Efeito de brilho dourado */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,215,0,0.08),transparent_70%)] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full max-w-md"
      >
        <Card className="backdrop-blur-lg bg-[#1C1C1C]/80 border border-[#2E2E2E] rounded-2xl shadow-[0_0_25px_rgba(255,215,0,0.1)]">
          <CardBody className="flex flex-col items-center p-8 space-y-6">
            <motion.h1
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-4xl font-bold text-[#FFD700] tracking-wide"
            >
              Registrar
            </motion.h1>

            <p className="text-[#BDBDBD] text-center text-sm">
              Crie sua conta para começar a avaliar e receber avaliações.
            </p>

            <div className="w-full space-y-4 mt-4">
              <Input
                placeholder="Nome completo"
                variant="bordered"
                color="primary"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                classNames={{
                  base: "border-1 p-2 rounded-md border-gray-500",
                  input: "text-[#F5F5F5] outline-none",
                }}
              />
              <Input
                placeholder="Apelido (nickname)"
                variant="bordered"
                color="primary"
                value={formData.nickname}
                onChange={(e) => setFormData({ ...formData, nickname: e.target.value })}
                classNames={{
                  base: "border-1 p-2 rounded-md border-gray-500",
                  input: "text-[#F5F5F5] outline-none",
                }}
              />
              <Input
                placeholder="Email"
                type="email"
                variant="bordered"
                color="primary"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                classNames={{
                  base: "border-1 p-2 rounded-md border-gray-500",
                  input: "text-[#F5F5F5] outline-none",
                }}
              />
              <Input
                placeholder="Senha"
                type="password"
                variant="bordered"
                color="primary"
                value={formData.password}
                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                classNames={{
                  base: "border-1 p-2 rounded-md border-gray-500",
                  input: "text-[#F5F5F5] outline-none",
                }}
              />

              {error && <p className="text-red-500 text-sm text-center">{error}</p>}

              <Button
                fullWidth
                className="bg-[#FFD700] text-[#0A0A0A] font-semibold rounded-xl py-2 cursor-pointer transition-all duration-300 hover:bg-[#e6c200] hover:scale-[1.03] active:scale-[0.98]"
                onPress={handleRegister}
                isLoading={loading}
                isDisabled={loading}
              >
                Registrar
              </Button>
            </div>

            <div className="text-sm text-[#BDBDBD] text-center pt-4">
              Já tem uma conta?{" "}
              <Link
                className="text-[#3A86FF] hover:text-[#5EA1FF] hover:underline transition-all duration-300 cursor-pointer"
                onPress={() => router.push("/")}
              >
                Entrar
              </Link>
            </div>
          </CardBody>
        </Card>

        <p className="text-center text-[#555] text-xs mt-8">
          © {new Date().getFullYear()} Rating — Todos os direitos reservados.
        </p>
      </motion.div>
    </main>
  );
}
