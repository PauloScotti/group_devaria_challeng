import { useEffect, useState } from "react";
import UserService from "@/services/UserService";
import Login from "@/components/Auth/Login";
import Header from "@/components/Header";
import Users from "@/components/Users";

const userService = new UserService();

export default function Index() {
  // null enquanto a sessão não foi conferida (ela fica no navegador).
  const [estaAutenticado, setEstaAutenticado] = useState(null);

  useEffect(() => {
    setEstaAutenticado(userService.estaAutenticado());
  }, []);

  if (estaAutenticado === null) {
    return null;
  }

  if (!estaAutenticado) {
    return <Login onLogin={() => setEstaAutenticado(true)} />;
  }

  return (
    <div className="container-principal">
      <Header />
      <Users />
    </div>
  );
}
