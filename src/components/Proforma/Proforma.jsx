import React, { useState } from 'react';

function Proforma() {
  const [formData, setFormData] = useState({
    nombre: '',
    correo: '',
    tipoMaqueta: '',
    descripcion: '',
    fechaEntrega: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Proforma enviada:', formData);
    alert('¡Tu solicitud de proforma ha sido enviada!');
  };

  return (
    <div className='Pro'>
      <h2 className='t'>Solicitud de Proforma</h2>
    <div className='prof'>
      <form onSubmit={handleSubmit}>
        <label>
          Nombre:
          <br />
          <input
            type="text"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            required
          />
        </label>
        <br />
        <label>
          Correo Electrónico:
          <br />
          <input
            type="email"
            name="correo"
            value={formData.correo}
            onChange={handleChange}
            required
          />
        </label>
        <br />
        <label>
          Tipo de Maqueta:
          <br />
          <select
            name="tipoMaqueta"
            value={formData.tipoMaqueta}
            onChange={handleChange}
            required
          >
            <option value="">Selecciona una opción</option>
            <option value="Arquitectónica">Arquitectónica</option>
            <option value="Escolar">Escolar</option>
            <option value="Industrial">Industrial</option>
            <option value="Otra">Otra</option>
          </select>
        </label>
        <br />
        <label>
          Descripción del Proyecto:
          <br />
          <textarea
            name="descripcion"
            value={formData.descripcion}
            onChange={handleChange}
            rows="4"
            required
          />
        </label>
        <br />
        <label>
          Fecha Estimada de Entrega:
          <br />
          <input
            type="date"
            name="fechaEntrega"
            value={formData.fechaEntrega}
            onChange={handleChange}
            required
          />
          <br />
        </label>
        <br />
        <button className="but" type="submit">Enviar Proforma</button>
      </form>
    </div>
    
    </div>
  );
}

export default Proforma;
