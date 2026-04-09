"use client";

import React, { createContext, useState } from "react";

type contextType={
  count:number,
  setcount:React.Dispatch<React.SetStateAction<number>>

}

export const CountContext = createContext<contextType|null>(null);

export default function CountProvider({
  children,
  initialCount,
}: {
  children: React.ReactNode;
  initialCount: number;
}) {
  const [count, setcount] = useState<number>(initialCount);

  return (
    <CountContext.Provider value={{ count, setcount }}>
      {children}
    </CountContext.Provider>
  );
}