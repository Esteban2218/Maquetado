import School1 from '../../assets/Escuela1.webp';
import School2 from '../../assets/Escuela2.webp';
import School3 from '../../assets/Escuela3.webp';
import School7 from '../../assets/Escuela7.webp';

const About = () => {
    return (
        <>
            <section className="container text-center" id="nosotros">
                <div className="servicios">
                    <h2 className="titulo-servicios">Recomendados por</h2>
                    <div className="linea" />
                </div>

                <div className="contenedor-escuelas">
                    <img src={School1} alt="School 1" />
                    <img src={School2} alt="School 2" />
                    <img src={School3} alt="School 3" />
                    <img src={School7} alt="School 7" />
                </div>
            </section>
            <main className="contenedor-para-describir">
                <div className="about-box">
                    <h3 className="about-title">¿Quiénes somos?</h3>
                    <p className="about-text">
                        Somos un grupo de jóvenes apasionados por la tecnología, la educación y el diseño.
                        Nuestro objetivo es crear soluciones digitales innovadoras que ayuden a estudiantes,
                        docentes y comunidades educativas para así mejorar su experiencia de aprendizaje, en nuevos temas.
                    </p>
                </div>
                <div className="about-box">
                    <h3 className="about-title">Nuestra misión</h3>
                    <p className="about-text">
                        Trabajamos en conjunto con instituciones educativas para desarrollar herramientas útiles,
                        accesibles y atractivas, integrando la creatividad con la funcionalidad. Creemos en el poder
                        de la colaboración y la innovación para generar un impacto positivo en la sociedad.
                    </p>
                </div>
            </main>

        </>
    );
}

export default About;
