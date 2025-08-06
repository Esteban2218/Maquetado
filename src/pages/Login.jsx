import { useState } from "react";
import { useNavigate, NavLink } from "react-router-dom";

const Login = () => {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Aquí puedes guardar o procesar nombre y email, ejemplo:
    alert(`Nombre: ${nombre}\nEmail: ${email}`);
    navigate("/formulario"); // Redirige a otra página
  };

  return (
    <main className="contenido-principal contenedor">
      <h3 className="text-center">Inicio de sesión</h3>
      <form className="formulario" onSubmit={handleSubmit}>
        <fieldset>
          <legend>Ingresa tus datos</legend>

          <div className="campo">
            <label>Nombre: </label>
            <input
              type="text"
              placeholder="Tu Nombre"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              required
            />
          </div>

          <div className="campo">
            <label>E-mail:</label>
            <input
              type="email"
              placeholder="Tu Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
        </fieldset>

        <input className="btn" type="submit" value="Enviar" />
      </form>
      <NavLink to="/registro" className="enlace">
        Si no tienes cuenta, puedes registrarte aquí
      </NavLink>
      <NavLink to="/" className="enlace">
        Regresar al inicio
      </NavLink>
    </main>
  );
};

export default Login;
