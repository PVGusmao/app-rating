'use client';

import { HeroUIProvider } from "@heroui/react";
import { UserProvider } from "../context/userContext";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <HeroUIProvider>
      <UserProvider>
        {children}
      </UserProvider>
    </HeroUIProvider>
  )
}