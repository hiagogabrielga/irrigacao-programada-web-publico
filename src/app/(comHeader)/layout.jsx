'use client'
import Header from "@/components/Header";
import Sidebar from "@/components/LateralBar";
import React, {useState, useEffect} from "react";
export default function RootLayout({ children }) {
  const [lista, setLista] = useState([])
  return (
      <div>
        <Header/>
        <Sidebar/>
        {children}
      </div>
  );
}
