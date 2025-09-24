const productos = [ // Lista de productos
  "Resistor 10k", 
  "Capacitor Electrolítico 100µF", 
  "Diodo 1N4007", 
  "LED Rojo", 
  "Transistor BC547", 
  "Regulador LM7805",  
  "Potenciómetro 10k", 
  "Arduino Uno",  
  "Fuente Switching 12V", 
  "Protoboard", 
  "Cable Dupont (8 unid.)", 
  "Otro"
];

// Generar 5 filas en la tabla
function generarFilas() {
  let html = "";
  for (let i=0; i<5; i++) {
    html += `
      <tr>
        <td><input type="number" id="cant${i}" min="1" value="0"></td>
        <td>
          <select id="prod${i}">
            <option value="">Seleccionar Producto</option>
            ${productos.map(p => `<option value="${p}">${p}</option>`).join("")}
          </select>
        </td>
        <td><input type="number" id="pu${i}" value="0"></td>
        <td><span id="precio${i}">0</span></td>
      </tr>
    `;
  }
  document.getElementById("productos").innerHTML = html;
}

// Ejecutar generación cuando el DOM esté listo
document.addEventListener("DOMContentLoaded", generarFilas);
