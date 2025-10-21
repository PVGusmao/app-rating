"use client";

import { useUser, User } from "@/app/context/userContext";
import api from "@/app/utils/api";
import { Input, Button, Card, CardBody, Avatar } from "@heroui/react";
import { motion } from "framer-motion";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FiStar } from "react-icons/fi";

export default function Dashboard() {
  const { setUser, search, setSearch } = useUser();
  const [data, setData] = useState<User[]>([]);
  const router = useRouter();

  const handleSearch = () => {
    api.get(`/users/${search}`)
      .then((response) => {
        setData(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
    // Aqui você pode chamar sua API de busca
  };

  useEffect(() => {
    function handleMe() {
      api.get("/users/me")
        .then((response) => {
          setUser(response.data);
        })
        .catch((error) => {
          console.log(error);
        });
    }
    
    handleMe();
  }, [setUser]);

  useEffect(() => {
    handleSearch();
  }, []);

  const calculateAverage = (user: User) => {
    if (!user.ratingsReceived || user.ratingsReceived.length === 0) return 0;
    const sum = user.ratingsReceived.reduce((acc, rating) => acc + rating.score, 0);
    return (sum / user.ratingsReceived.length).toFixed(1);
  };

  const handleUserClick = (userId: string) => {
    router.push(`/screens/profile/${userId}`);
  };

  return (
    <main className="min-h-screen flex flex-col items-center justify-start bg-[#0D0D0D] text-white px-4 pt-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="w-full flex flex-col items-center justify-center"
      >
        <div className="flex items-center gap-2">
          <Image src="/dtom_no_bg.png" alt="Logo" width={100} height={100} />
          <div className="flex flex-col gap-2">
            <p className="text-sm text-[#BDBDBD]">Buscar parceiro</p>

            <div className="flex gap-2 w-full min-w-[500px]">
              <Input
                placeholder="Digite o apelido, o id ou o nome do parceiro..."
                variant="bordered"
                value={search}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSearch();
                  }
                }}
                onChange={(e) => setSearch(e.target.value)}
                classNames={{
                  inputWrapper: "border-2 border-[#2E2E2E] bg-[#1C1C1C] rounded-l-xl hover:border-[#2E2E2E] data-[hover=true]:border-[#2E2E2E] group-data-[focus=true]:border-[#e6c200] flex-1 border p-2 rounded-l-xl border-[#2E2E2E] bg-[#1C1C1C]",
                  input: "text-[#e6c200] placeholder:text-[#8d8d8d] outline-none",
                }}
              />
              <Button
                className="bg-[#e6c200] w-full max-w-[100px] text-[#0A0A0A] font-semibold rounded-r-xl p-0 hover:bg-[#e6c200] hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 cursor-pointer"
                onPress={handleSearch}
              >
                <p className="text-md font-semibold w-full text-center min-w-[100px]">
                  Buscar
                </p>
              </Button>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Lista de Usuários */}
      {data && data.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
          className="w-full max-w-6xl mt-12 px-4 mb-24"
        >
          <h2 className="text-2xl font-bold text-[#e6c200] mb-6">
            Resultados ({data.length})
          </h2>

          <div className="flex flex-col gap-5 w-full">
            {data.map((user, index) => (
              <motion.div
                key={user.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="w-full"
              >
                <Card
                  isPressable
                  onPress={() => handleUserClick(user.id)}
                  className="bg-[#1C1C1C] border-2 border-[#2E2E2E] hover:border-[#e6c200] transition-all duration-300 cursor-pointer hover:shadow-lg hover:shadow-[#e6c200]/20 w-full rounded-2xl"
                >
                  <CardBody className="p-8">
                    <div className="flex items-center gap-8 w-full">
                      {/* Avatar */}
                      <Avatar
                        name={user.name}
                        size="lg"
                        className="w-24 h-24 text-4xl font-bold shrink-0"
                        classNames={{
                          base: "bg-gradient-to-br from-[#e6c200] to-[#b89f00] shadow-lg shadow-[#e6c200]/30",
                          name: "text-[#0A0A0A] font-bold text-4xl"
                        }}
                        showFallback
                        isBordered
                        color="warning"
                      />

                      {/* Informações Principais */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-6">
                          {/* Nome e Detalhes */}
                          <div className="text-start space-y-2">
                            <h3 className="text-2xl font-bold text-[#F5F5F5] tracking-tight">
                              {user.name} - {user.id}
                            </h3>
                            <div className="flex items-center gap-3">
                              <p className="text-base text-[#e6c200] font-medium">
                                @{user.nickname}
                              </p>
                              <span className="text-[#2E2E2E]">•</span>
                              <p className="text-sm text-[#8d8d8d]">
                                {user.email}
                              </p>
                            </div>
                            
                            {/* Badges */}
                            <div className="flex items-center gap-2 mt-3">
                              {(user.ratingsGiven?.length || 0) > 0 && (
                                <span className="px-3 py-1.5 bg-[#2E2E2E] text-[#e6c200] text-xs rounded-lg font-semibold flex items-center gap-1.5 border border-[#3a3a3a]">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#e6c200]"></span>
                                  {user.ratingsGiven?.length} dadas
                                </span>
                              )}
                              {(user.ratingsReceived?.length || 0) > 0 && (
                                <span className="px-3 py-1.5 bg-[#0D0D0D] border border-[#2E2E2E] text-[#BDBDBD] text-xs rounded-lg font-semibold flex items-center gap-1.5">
                                  <span className="w-1.5 h-1.5 rounded-full bg-[#BDBDBD]"></span>
                                  {user.ratingsReceived?.length} recebidas
                                </span>
                              )}
                            </div>
                          </div>
                          
                          {/* Estatísticas - Card à direita */}
                          <div className="flex gap-4">
                            {/* Média de Avaliações */}
                            <div className="bg-[#0D0D0D] rounded-xl p-4 border border-[#2E2E2E] min-w-[120px] text-center">
                              <div className="flex items-center justify-center gap-2 mb-2">
                                <FiStar className="text-[#e6c200] text-2xl fill-[#e6c200]" />
                                <span className="text-3xl font-bold text-[#e6c200]">
                                  {calculateAverage(user)}
                                </span>
                              </div>
                              <div className="text-xs text-[#8d8d8d] font-medium uppercase tracking-wide">
                                Média
                              </div>
                            </div>
                            
                            {/* Total de Avaliações */}
                            <div className="bg-[#0D0D0D] rounded-xl p-4 border border-[#2E2E2E] min-w-[120px] text-center">
                              <div className="text-3xl font-bold text-[#F5F5F5] mb-2">
                                {user.ratingsReceived?.length || 0}
                              </div>
                              <div className="text-xs text-[#8d8d8d] font-medium uppercase tracking-wide">
                                Avaliações
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardBody>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </main>
  );
}
