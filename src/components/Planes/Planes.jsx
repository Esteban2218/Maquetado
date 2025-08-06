const Planes = () => {
    return (
       <section className="plan">
        <div className="titu">
            <h2>Planes que ofrecemos</h2>
            <p>Aquí te mostramos los distintos planes disponibles...</p>
        </div>
        <div class="container">
  <table class="table">
    <caption>Nuestros Planes de Servicios</caption>
    <thead>
      <tr>
        <th scope="col">Características</th>
        <th scope="col">Básico</th>
        <th scope="col">Intermedio</th>
        <th scope="col">Premium</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row">Precio mensual</th>
        <td>$19</td>
        <td>$49</td>
        <td>$99</td>
      </tr>
      <tr>
        <th scope="row">Almacenamiento</th>
        <td>10 GB</td>
        <td>50 GB</td>
        <td>500 GB</td>
      </tr>
      <tr>
        <th scope="row">Proyectos activos</th>
        <td>5</td>
        <td>50</td>
        <td>Ilimitados</td>
      </tr>
      <tr>
        <th scope="row">Soporte por correo</th>
        <td>✓</td>
        <td>✓</td>
        <td>✓</td>
      </tr>
      <tr>
        <th scope="row">Soporte telefónico</th>
        <td>–</td>
        <td>✓</td>
        <td>✓</td>
      </tr>
      <tr>
        <th scope="row">Account Manager dedicado</th>
        <td>–</td>
        <td>–</td>
        <td>✓</td>
      </tr>
      <tr>
        <th scope="row">Botón</th>
        <td><button className="but">Elegir</button></td>
        <td><button className="but">Elegir</button></td>
        <td><button className="but">Elegir</button></td>
      </tr>
    </tbody>
  </table>
</div>



       </section>
       
       
    )
}

export default Planes 
