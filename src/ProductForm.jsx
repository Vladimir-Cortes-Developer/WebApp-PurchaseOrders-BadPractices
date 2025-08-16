// src/ProductForm.jsx
import React, { useState } from 'react';
import Swal from 'sweetalert2';

const ProductForm = () => {
  const [product, setProduct] = useState({
    productName: '',
    supplierId: '',
    unitPrice: '',
    package: '',
    isDiscontinued: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setProduct((prevProduct) => ({
      ...prevProduct,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('https://localhost:7177/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(product),
      });

      if (!response.ok) {
        throw new Error('Error al guardar el producto');
      }

      // Muestra la alerta de éxito con SweetAlert2
      Swal.fire({
        title: '¡Éxito!',
        text: 'Producto guardado correctamente',
        icon: 'success',
        confirmButtonText: 'Ok',
      });

      // Limpia el formulario
      setProduct({
        productName: '',
        supplierId: '',
        unitPrice: '',
        package: '',
        isDiscontinued: false,
      });

    } catch (error) {
      console.error('Error:', error);
      Swal.fire({
        title: 'Error',
        text: 'No se pudo guardar el producto',
        icon: 'error',
        confirmButtonText: 'Ok',
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '400px', margin: 'auto', padding: '20px', border: '1px solid #ccc', borderRadius: '8px' }}>
      <h2>Agregar Nuevo Producto</h2>
      
      <label>
        Nombre del Producto:
        <input
          type="text"
          name="productName"
          value={product.productName}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        ID del Proveedor:
        <input
          type="number"
          name="supplierId"
          value={product.supplierId}
          onChange={handleChange}
          required
        />
      </label>

      <label>
        Precio Unitario:
        <input
          type="number"
          name="unitPrice"
          value={product.unitPrice}
          onChange={handleChange}
        />
      </label>

      <label>
        Paquete:
        <input
          type="text"
          name="package"
          value={product.package}
          onChange={handleChange}
        />
      </label>

      <label>
        Descontinuado:
        <input
          type="checkbox"
          name="isDiscontinued"
          checked={product.isDiscontinued}
          onChange={handleChange}
        />
      </label>

      <button type="submit">Guardar Producto</button>
    </form>
  );
};

export default ProductForm;