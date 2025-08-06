import { useState } from "react";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { auth } from "../firebase";
import { NavLink, useNavigate } from "react-router-dom";

const Register = () => {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);

      // Actualizar el nombre en el perfil del usuario Firebase
      await updateProfile(userCredential.user, {
        displayName: nombre,
      });

      alert("Registrado correctamente");
      navigate("/login"); // o a otra ruta que quieras
    } catch (error) {
      alert(error.message);
    }
  };

  return (
    <main className="contenido-principal contenedor">
      <h3 className="text-center">Registro</h3>
      <form className="formulario" onSubmit={handleRegister}>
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

          <div className="campo">
            <label>Contraseña:</label>
            <input
              type="password"
              placeholder="Tu Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
        </fieldset>

        <input className="btn" type="submit" value="Enviar" />
      </form>
      <NavLink to="/login" className="enlace">
        Si ya tienes cuenta, puedes iniciar sesión aquí
      </NavLink>
    </main>
  );
};

export default Register;
