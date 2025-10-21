"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import api from "../utils/api";
import { useUser } from "../context/userContext";

interface SplashScreenProps {
  onComplete: () => void;
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const { setUser } = useUser();

  const [isVisible, setIsVisible] = useState(true);
  const router = useRouter();

  useEffect(() => {
    // Verifica se o usuário está autenticado
    const checkAuth = async () => {
      try {
        const token = localStorage.getItem("token");
        if (token) {
          const response = await api.get("/users/me");
          if (response.data.id) {
            setUser(response.data);
            // Usuário autenticado - redireciona para dashboard
            setTimeout(() => {
              router.push("/screens/dashboard");
            }, 2000);
            return;
          }
        }
      } catch (error) {
        console.log("Usuário não autenticado:", error);
      }
      
      // Usuário não autenticado - mostra splash por 3 segundos e vai para login
      setTimeout(() => {
        setIsVisible(false);
        setTimeout(onComplete, 500);
      }, 3000);
    };

    checkAuth();
  }, [router, onComplete]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black"
        >
          <div className="flex flex-col items-center justify-center">
            {/* Imagem de fundo */}
            <div className="">
              <Image
                src="/dont tread on me.png"
                alt="Don't Tread On Me"
                width={200}
                height={200}
                className="object-cover"
                priority
              />
              {/* Overlay escuro para melhorar legibilidade do texto */}
              <div className="absolute inset-0 bg-black/40" />
            </div>

            {/* Conteúdo central */}
            <div className="relative z-10 flex flex-col items-center justify-center text-center">
              {/* Logo/Título principal */}

              {/* Subtítulo */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ 
                  duration: 0.6, 
                  ease: "easeOut",
                  delay: 0.6 
                }}
                className="text-xl md:text-2xl text-[#FFD700] font-medium tracking-wide"
                style={{
                  textShadow: "0 0 10px rgba(255, 215, 0, 0.4)"
                }}
              >
                Plataforma de Reputação Descentralizada
              </motion.p>

              {/* Indicador de carregamento */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1 }}
                className="mt-8"
              >
                <div className="flex space-x-1">
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      className="w-2 h-2 bg-[#FFD700] rounded-full"
                      animate={{
                        scale: [1, 1.5, 1],
                        opacity: [0.5, 1, 0.5]
                      }}
                      transition={{
                        duration: 1,
                        repeat: Infinity,
                        delay: i * 0.2,
                        ease: "easeInOut"
                      }}
                    />
                  ))}
                </div>
              </motion.div>

              {/* Texto de carregamento */}
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 1.2 }}
                className="mt-4 text-sm text-gray-300"
              >
                Carregando...
              </motion.p>
            </div>
            {/* Efeito de brilho dourado */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 1 }}
              className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,215,0,0.1),transparent_70%)] pointer-events-none"
            />
          </div>
         
        </motion.div>
      )}
    </AnimatePresence>
  );
}
