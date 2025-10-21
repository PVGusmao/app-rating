"use client";

import api from "@/app/utils/api";
import { motion } from "framer-motion";
import { Card, CardBody, Avatar, Button } from "@heroui/react";
import { useEffect, useState } from "react";
import { FiCopy, FiCheck, FiArrowLeft } from "react-icons/fi";
import { useParams, useRouter } from "next/navigation";
import { User } from "@/app/context/userContext";

export default function UserProfile() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);
  const router = useRouter();

  const params = useParams();

  useEffect(() => {
    if (params.id) {
      setLoading(true);
      api.get(`/users/${params.id}`)
        .then((response) => {
          setUser(response.data[0]);
        })
        .catch((error) => {
          console.error("Erro ao carregar usuário:", error);
        })
        .finally(() => {
          setLoading(false);
        });
    }
  }, [params.id]);

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Erro ao copiar:", err);
    }
  };

  // Formata data
  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  // Renderiza estrelas
  const renderStars = (score: number) => {
    return (
      <div className="flex gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            className={`text-xl ${star <= score ? "text-[#e6c200]" : "text-[#2E2E2E]"}`}
          >
            ★
          </span>
        ))}
      </div>
    );
  };

  if (loading) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#0D0D0D] text-white">
        <p className="text-[#8d8d8d]">Carregando...</p>
      </main>
    );
  }

  if (!user) {
    return (
      <main className="min-h-screen flex items-center justify-center bg-[#0D0D0D] text-white">
        <div className="text-center">
          <p className="text-[#8d8d8d] mb-4">Usuário não encontrado.</p>
          <Button
            onPress={() => router.push("/screens/dashboard")}
            className="bg-[#e6c200] text-[#0A0A0A] font-semibold"
          >
            Voltar ao Dashboard
          </Button>
        </div>
      </main>
    );
  }

  // Calcula a média das avaliações recebidas
  const averageRating = user.ratingsReceived?.length > 0
    ? (user.ratingsReceived.reduce((sum, rating) => sum + rating.score, 0) / user.ratingsReceived.length).toFixed(1)
    : "0.0";

  return (
    <main className="min-h-screen bg-[#0D0D0D] text-white px-4 py-8 pt-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="max-w-6xl mx-auto"
      >
        {/* Botão Voltar */}
        <Button
          onPress={() => router.back()}
          className="flex mb-6 bg-transparent border-2 border-[#2E2E2E] hover:border-[#e6c200] text-[#F5F5F5]"
          startContent={<FiArrowLeft />}
        >
          Voltar
        </Button>

        {/* Cabeçalho do Perfil */}
        <div className="flex flex-col md:flex-row gap-6 mb-8">
          {/* Avatar e Informações Principais */}
          <Card className="flex-1 bg-[#1C1C1C] border-2 border-[#2E2E2E]">
            <CardBody className="p-6">
              <div className="flex items-start gap-6">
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

                {/* Informações */}
                <div className="flex-1">
                  <h1 className="text-3xl font-bold text-[#e6c200] mb-2">
                    {user.name}
                  </h1>
                  <p className="text-xl text-[#BDBDBD] mb-3">@{user.nickname}</p>
                  <p className="text-[#8d8d8d] mb-2">{user.email}</p>
                  
                  {/* ID com botão de copiar */}
                  <div className="flex items-center gap-2 mb-4">
                    <span className="text-sm text-[#8d8d8d]">
                      <span className="font-semibold text-[#e6c200]">ID: </span>
                      {user.id}
                    </span>
                    <button
                      onClick={() => copyToClipboard(user.id)}
                      className="p-1.5 hover:bg-[#2E2E2E] rounded-lg transition-all duration-200 group relative cursor-pointer"
                      title="Copiar ID"
                    >
                      {copied ? (
                        <FiCheck className="h-4 w-4 text-green-500 cursor-pointer" />
                      ) : (
                        <FiCopy className="h-4 w-4 text-[#8d8d8d] group-hover:text-[#e6c200] cursor-pointer" />
                      )}
                    </button>
                    {copied && (
                      <motion.span
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0 }}
                        className="text-xs text-green-500 font-semibold"
                      >
                        Copiado!
                      </motion.span>
                    )}
                  </div>

                  <div className="flex gap-4 text-sm text-[#8d8d8d]">
                    <div>
                      <span className="font-semibold text-[#e6c200]">Membro desde: </span>
                      {formatDate(user.createdAt)}
                    </div>
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>

          {/* Estatísticas */}
          <Card className="md:w-80 bg-[#1C1C1C] border-2 border-[#2E2E2E]">
            <CardBody className="p-6">
              <h2 className="text-xl font-bold text-[#e6c200] mb-4">Estatísticas</h2>
              
              <div className="space-y-4">
                <div className="text-center p-4 bg-[#0D0D0D] rounded-xl border border-[#2E2E2E]">
                  <div className="text-4xl font-bold text-[#e6c200] mb-1">
                    {averageRating}
                  </div>
                  <div className="text-sm text-[#8d8d8d]">Média Geral</div>
                  <div className="mt-2 flex justify-center">
                    {renderStars(Math.round(parseFloat(averageRating)))}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div className="text-center p-3 bg-[#0D0D0D] rounded-xl border border-[#2E2E2E]">
                    <div className="text-2xl font-bold text-[#e6c200]">
                      {user?.ratingsReceived?.length || 0}
                    </div>
                    <div className="text-xs text-[#8d8d8d]">Recebidas</div>
                  </div>
                  <div className="text-center p-3 bg-[#0D0D0D] rounded-xl border border-[#2E2E2E]">
                    <div className="text-2xl font-bold text-[#e6c200]">
                      {user?.ratingsGiven?.length || 0}
                    </div>
                    <div className="text-xs text-[#8d8d8d]">Dadas</div>
                  </div>
                </div>
              </div>
            </CardBody>
          </Card>
        </div>

        {/* Avaliações Recebidas */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          className="mb-8"
        >
          <h2 className="text-2xl font-bold text-[#e6c200] mb-4">
            Avaliações Recebidas ({user?.ratingsReceived?.length || 0})
          </h2>
          
          {!user?.ratingsReceived || user.ratingsReceived.length === 0 ? (
            <Card className="bg-[#1C1C1C] border-2 border-[#2E2E2E]">
              <CardBody className="p-6 text-center text-[#8d8d8d]">
                Este usuário ainda não recebeu nenhuma avaliação.
              </CardBody>
            </Card>
          ) : (
            <div className="grid gap-4">
              {user.ratingsReceived.map((rating) => (
                <Card key={rating.id} className="bg-[#1C1C1C] border-2 border-[#2E2E2E] hover:border-[#e6c200] transition-colors duration-300">
                  <CardBody className="p-5">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-3">
                        <Avatar
                          name={rating.fromUser?.name || "?"}
                          size="md"
                          className="w-12 h-12 text-lg font-bold shrink-0"
                          classNames={{
                            base: "bg-gradient-to-br from-[#e6c200] to-[#b89f00]",
                            name: "text-[#0A0A0A] font-bold"
                          }}
                          showFallback
                        />
                        <div>
                          <p className="font-semibold text-[#F5F5F5]">
                            {rating.fromUser?.name || "Usuário anônimo"}
                          </p>
                          <p className="text-sm text-[#8d8d8d]">
                            @{rating.fromUser?.nickname || "anônimo"}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        {renderStars(rating.score)}
                        <p className="text-xs text-[#8d8d8d] mt-1">
                          {formatDate(rating.createdAt)}
                        </p>
                      </div>
                    </div>
                    {rating.comment && (
                      <div className="mt-2 p-3 bg-[#0D0D0D] rounded-lg border border-[#2E2E2E]">
                        <p className="text-[#BDBDBD] italic">&ldquo;{rating.comment}&rdquo;</p>
                      </div>
                    )}
                  </CardBody>
                </Card>
              ))}
            </div>
          )}
        </motion.div>

        {/* Avaliações Dadas */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
          className="mb-12"
        >
          <h2 className="text-2xl font-bold text-[#e6c200] mb-4">
            Avaliações Dadas ({user?.ratingsGiven?.length || 0})
          </h2>
          
          {!user?.ratingsGiven || user.ratingsGiven.length === 0 ? (
            <Card className="bg-[#1C1C1C] border-2 border-[#2E2E2E]">
              <CardBody className="p-6 text-center text-[#8d8d8d]">
                Este usuário ainda não deu nenhuma avaliação.
              </CardBody>
            </Card>
          ) : (
            <div className="grid gap-4">
              {user.ratingsGiven.map((rating) => (
                <Card key={rating.id} className="bg-[#1C1C1C] border-2 border-[#2E2E2E] hover:border-[#e6c200] transition-colors duration-300">
                  <CardBody className="p-5">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center gap-3">
                        <Avatar
                          name={rating.toUser?.name || "?"}
                          size="md"
                          className="w-12 h-12 text-lg font-bold shrink-0"
                          classNames={{
                            base: "bg-gradient-to-br from-[#e6c200] to-[#b89f00]",
                            name: "text-[#0A0A0A] font-bold"
                          }}
                          showFallback
                        />
                        <div>
                          <p className="font-semibold text-[#F5F5F5]">
                            {rating.toUser?.name || "Usuário anônimo"}
                          </p>
                          <p className="text-sm text-[#8d8d8d]">
                            @{rating.toUser?.nickname || "anônimo"}
                          </p>
                        </div>
                      </div>
                      <div className="text-right">
                        {renderStars(rating.score)}
                        <p className="text-xs text-[#8d8d8d] mt-1">
                          {formatDate(rating.createdAt)}
                        </p>
                      </div>
                    </div>
                    {rating.comment && (
                      <div className="mt-2 p-3 bg-[#0D0D0D] rounded-lg border border-[#2E2E2E]">
                        <p className="text-[#BDBDBD] italic">&ldquo;{rating.comment}&rdquo;</p>
                      </div>
                    )}
                  </CardBody>
                </Card>
              ))}
            </div>
          )}
        </motion.div>
      </motion.div>
    </main>
  );
}
