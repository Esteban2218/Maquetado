import { NavLink } from "react-router-dom";
import { FiGithub, FiTwitter, FiLinkedin, FiYoutube } from "react-icons/fi";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-8">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center">
          <div>
            <h2 className="text-xl font-bold">MaquetSmart</h2>
            <p className="text-sm mt-2">
              Creando maquetas 3D personalizadas para tus proyectos escolares.
            </p>
          </div>
          <div>
            <h3 className="text-lg font-semibold">Síguenos</h3>
            <div className="flex space-x-4 mt-2">
              <NavLink to="https://github.com" target="_blank">
                <FiGithub size={24} />
              </NavLink>
              <NavLink to="https://twitter.com" target="_blank">
                <FiTwitter size={24} />
              </NavLink>
              <NavLink to="https://linkedin.com" target="_blank">
                <FiLinkedin size={24} />
              </NavLink>
              <NavLink to="https://youtube.com" target="_blank">
                <FiYoutube size={24} />
              </NavLink>
            </div>
          </div>
        </div>
        <div className="mt-6 border-t border-gray-700 pt-4 text-center text-sm">
          <p>&copy; {new Date().getFullYear()} MaquetSmart. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
