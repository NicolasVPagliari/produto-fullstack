import { Navigate, Route, Routes } from "react-router-dom";
import ListarCategorias from "../pages/categorias/listar-categorias";
import ListarPordutos from "../pages/produtos/listar-produtos";
import EditarCategoria from "../pages/categorias/editar-categoria";
import FormularioNovaCategoria from "../pages/categorias/formulario-nova-categoria";

export default function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<h1>Página Inicial</h1>} />
      <Route path="/categorias" element={<ListarCategorias />} />
      <Route path="/produtos" element={<ListarPordutos />} />
      <Route path="/categorias/novo" element={<FormularioNovaCategoria/>}/>
      <Route
        path="/categorias/:categoriaId/editar"
        element={<EditarCategoria />}
      />
      <Route path="*" element={<Navigate to="/"/>}/>
    </Routes>
  );
}
