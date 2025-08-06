import { NavLink } from "react-router-dom";

const Contacto = () => {
    return (
        <section className="contact">
            <h1 className="contact__title hero__title">Contacto</h1>
            <p className="contact__text hero__subtitle">Si deseas que alguien se comunique contigo, déjanos tus datos</p>
            <p className="contact__text hero__subtitle">Se estarán comunicando contigo en breve</p>

            <form className="contact__form">
                <div className="contact__form-group">
                    <label htmlFor="nombre" className="contact__label">Nombre:</label>
                    <input type="text" id="nombre" name="nombre" className="contact__input" />
                </div>
                <div className="contact__form-group">
                    <label htmlFor="telefono" className="contact__label">Número de teléfono:</label>
                    <input type="text" id="telefono" name="telefono" className="contact__input" />
                </div>
                <div className="contact__form-group">
                    <label htmlFor="email" className="contact__label">Email:</label>
                    <input type="email" id="email" name="email" className="contact__input" />
                </div>
                <div className="contact__form-group">
                    <label htmlFor="mensaje" className="contact__label">Mensaje:</label>
                    <textarea id="mensaje" name="mensaje" rows="4" className="contact__textarea" />
                </div>

                <button type="submit" className="button contact__button">Enviar</button>
            </form>

            <NavLink to="/" className="button contact__back-button">Volver al inicio</NavLink>
        </section>
    );
};

export default Contacto;
