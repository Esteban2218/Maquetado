import { NavLink } from "react-router"

const Questions = () => {
    return (
        <section className="preguntas">
            <h3 className="titulo">Preguntas Frecuentes</h3><br />
            <div className='pr'>
            <div className="preg">
                <h4>¿Tipo de maquetas que ofrecen?</h4>
               <p>Ofrecemos maquetas para escuelas, colegios, universidades en 3D <br />
                Trabajamos con madera, cartón, impresiones 3D.</p>
            </div>
            <div className='preg'>
                <h4>¿Realizan maquetas personalizadas?</h4>
                <p>Si, todas las maquetas se pueden personalizar según tus necesidades.</p>
            </div>
            </div>
            <div className='pr'>
            <div className='preg'>
                <h4>¿Realizan envios a todo el país?</h4>
                <p>Si, realizamos envios a todo el Ecuador por servientrega <br />
                El costo del envio se calcula por la ciudad de destino.</p>
            </div>
            <div className='preg'>
                <h4>¿Cuánto tiempo tarda la entrega?</h4>
                <p>La entrega se tarda de entre 5 a 7 días habiles esto se debe
                a la realización de la maqueta y el destino. <br />
                "El tiempo puede variar dependiendo del estilo de la maqueta"</p>
                </div>
            </div>
            <NavLink to="/" className="button contact__back-button">Volver al Inicio</NavLink>

        </section>
    )
}

export default Questions 