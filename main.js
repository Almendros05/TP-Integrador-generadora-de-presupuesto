// ==== FUNCIÓN CALCULAR ====
function calcular() {
  let subtotal = 0; // Inicializamos el subtotal

  for (let i=0; i<5; i++) {
    let cant = parseFloat(document.getElementById("cant"+i).value) || 0; // Cantidad
    let pu = parseFloat(document.getElementById("pu"+i).value) || 0;     // Precio unitario
    let precio = cant * pu; // Precio total de la fila

    document.getElementById("precio"+i).innerText = precio.toFixed(2);
    subtotal += precio;
  }

  let iva = subtotal * 0.21;
  let total = subtotal + iva;

  document.getElementById("subtotal").innerText = subtotal.toFixed(2);
  document.getElementById("iva").innerText = iva.toFixed(2);
  document.getElementById("total").innerText = total.toFixed(2);

  document.getElementById("ahora12").innerText = (total / 12).toFixed(2);
  document.getElementById("ahora18").innerText = ((total*1.75) / 18).toFixed(2);
}

// ==== FUNCIÓN EXPORTAR PDF ====
function exportarPDF() {
  const { jsPDF } = window.jspdf; // Obtenemos la clase jsPDF
  const doc = new jsPDF(); // Creamos documento nuevo

  let cliente = document.getElementById("cliente").value;

  doc.setFontSize(14);
  doc.text("Presupuesto - Componentes Electrónicos", 20, 20);
  doc.text("Cliente: " + cliente, 20, 30);

  let y = 50; // posición vertical
  for (let i=0; i<5; i++) {
    let prod = document.getElementById("prod"+i).value;
    let cant = document.getElementById("cant"+i).value;
    let pu = document.getElementById("pu"+i).value;
    let precio = document.getElementById("precio"+i).innerText;

    if (cant > 0 && prod !== "") {
      doc.text(`${cant} x ${prod} ($${pu}) = $${precio}`, 20, y);
      y += 10;
    }
  }

  y += 10;
  doc.text("Subtotal: $" + document.getElementById("subtotal").innerText, 20, y);
  doc.text("IVA (21%): $" + document.getElementById("iva").innerText, 20, y+10);
  doc.text("Total: $" + document.getElementById("total").innerText, 20, y+20);

  doc.save("presupuesto.pdf");
}

// Añadir eventos a los botones después de cargar el DOM
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("btnCalcular").addEventListener("click", calcular);
  document.getElementById("btnPDF").addEventListener("click", exportarPDF);
});
