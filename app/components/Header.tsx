"use client";

import { useRouter } from "next/navigation";
import { User, useUser } from "../context/userContext";
import { Button, Navbar, NavbarContent, NavbarItem } from "@heroui/react";
import Link from "next/link";

export default function Header() {
  const { setUser } = useUser();
  const router = useRouter();

  const handleLogout = () => {
    localStorage.removeItem("token");
    setUser({} as User);
    router.push("/");
  };

  return (
    <Navbar isBordered className="h-20 flex justify-between items-center px-4">
      <Link href="/screens/dashboard">
        <p className="text-2xl font-bold text-[#e6c200]">Rating</p>
      </Link>
      <NavbarContent justify="end">
        <NavbarItem className="hidden lg:flex">
          <Link href="/screens/profile">Perfil</Link>
        </NavbarItem>
        <NavbarItem>
          <Button onPress={handleLogout} color="primary" variant="flat">
            Sair
          </Button>
        </NavbarItem>
      </NavbarContent>
    </Navbar>
  );
}
