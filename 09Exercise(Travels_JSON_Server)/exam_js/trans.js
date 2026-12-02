document.addEventListener("DOMContentLoaded", () => {
    console.log("TransactionPage JS cargado con conexión a db.json.");

    const adminTableBody = document.querySelector(".admin-table tbody");
    const adminAlert = document.getElementById("admin-alert");

    async function cargarTransacciones() {
        try {
            const respuesta = await fetch("db.json");
            if (!respuesta.ok) throw new Error("Error al cargar db.json");
            
            const data = await respuesta.json();
            
            renderizarTablaTransacciones(data.transactions);

        } catch (error) {
            console.error("No se pudieron cargar las transacciones:", error);
            mostrarAlerta("Error al cargar los datos de transacciones.", "error");
        }
    }

    function renderizarTablaTransacciones(transacciones) {
        if (!adminTableBody) return;
        
        adminTableBody.innerHTML = "";

        transacciones.forEach(tx => {
            const tr = document.createElement("tr");
            tr.setAttribute("data-id", tx.id);

            tr.innerHTML = `
                <td>#${tx.id}</td>
                <td>${tx.name} ${tx.surname}</td>
                <td>${tx.email}</td>
                <td>${tx.propertyId}</td>
                <td>${tx.status}</td>
                <td>
                    <button class="btn-delete" data-id="${tx.id}">Delete</button>
                </td>
            `;
            adminTableBody.appendChild(tr);
        });
    }


    function mostrarAlerta(texto, tipo = "success") {
        if (!adminAlert) return;
        adminAlert.textContent = texto;
        adminAlert.className = `alert-box ${tipo}`;
        
        // La alerta desaparece sola a los 3 segundos
        setTimeout(() => {
            adminAlert.classList.add("hidden");
        }, 3000);
    }


    if (adminTableBody) {
        adminTableBody.addEventListener("click", (e) => {
            if (e.target.classList.contains("btn-delete")) {
                const idTx = e.target.getAttribute("data-id");
                const fila = e.target.closest("tr");

                if (confirm(`¿Estás seguro de que deseas eliminar la transacción #${idTx}?`)) {
                    if (fila) fila.remove();
                    mostrarAlerta(`Transacción #${idTx} eliminada correctamente.`, "success");
                }
            }
        });
    }

    cargarTransacciones();
});
