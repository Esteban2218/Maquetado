import { NavLink } from "react-router";

const Gallery = () => {
    return (
        <section className="contenedor-galleria" id="galeria">
            <div className="galeri">
                <h2 className="titulo-galeria">Nuestros servicios</h2>
            </div>

            <div className="contenedor-img-gal">
                <img src="https://www.maquetas.tech/wp-content/uploads/2022/07/Maqueta-Hyatt2.jpg" alt="primera imagen" />
                <img src="https://maquetashistoricas.com/wp-content/uploads/2019/07/SistemaSolarAlambre.jpg" alt="segunda imagen" />
                <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRadpLIb-4mMDLw2eTSbblBzAdLYRPvMWDCTw&s" alt="tercera imagen" /><br />
                <img src="https://maquetasarquitectonicas.es/wp-content/uploads/2022/07/Maqueta-de-casa-con-piscina.jpg" alt="cuarta imagen" />
                <img src="https://maquetasarquitectonicas.es/wp-content/uploads/2024/05/Maqueta-de-casa-flotante.jpg" alt="quinta imagen" />
            </div>
            <NavLink to="/" className="button contact__back-button">Volver al inicio</NavLink>
            
            
        </section>
    );
};

export default Gallery;
