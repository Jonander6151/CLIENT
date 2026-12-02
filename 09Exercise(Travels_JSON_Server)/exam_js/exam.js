document.addEventListener("DOMContentLoaded", () => {

    const containerAllProp = document.getElementById("container-all-prop");
    const typeSelect = document.getElementById("type-select");


    async function cargarDatosInmobiliaria() {
        try {
            const respuesta = await fetch("db.json");
            if (!respuesta.ok) throw new Error("No se pudo cargar el archivo db.json");
            
            const data = await respuesta.json();
            

            renderizarInmuebles(data.properties);
            

            llenarSelectTipos(data.properties);

        } catch (error) {
            console.error("Error al obtener los datos:", error);
            if (containerAllProp) {
                containerAllProp.innerHTML = "<p>Error al cargar el catálogo de inmuebles.</p>";
            }
        }
    }

    function renderizarInmuebles(inmuebles) {
        if (!containerAllProp) return;
        containerAllProp.innerHTML = "";

        inmuebles.forEach(piso => {
            const article = document.createElement("article");
            const claseDisponibilidad = piso.available ? "card-available" : "card-unavailable";
            const claseTag = piso.operation.toLowerCase() === "venta" ? "tag-sale" : "tag-rent";

            article.className = `property-card card-border ${claseDisponibilidad}`;
            
            article.innerHTML = `
                <div class="property-image" style="background-image: url('${piso.image}')">
                    <span class="property-tag ${claseTag}">
                        <strong class="tag-operation">${piso.operation.toUpperCase()}</strong>
                        <span class="tag-type">·${piso.type}</span>
                    </span>
                </div> 
                <div class="property-info">
                   <div class="property-heading">
                        <h3>${piso.name}</h3>
                        <p class="property-city">${piso.city}</p>
                  </div>
                  <div class="property-price-wrap">
                    <p class="property-price">${piso.price} € ${piso.operation.toLowerCase() === 'alquiler' ? '/ mes' : ''}</p>
                  </div> 
                </div>   
                <button class="text-link text-link-primary" data-id="${piso.id}">Ver propiedad ↗</button>
            `;
            containerAllProp.appendChild(article);
        });
    }

    function llenarSelectTipos(inmuebles) {
        if (!typeSelect) return;
        
        const tiposUnicos = [...new Set(inmuebles.map(p => p.type))];

        tiposUnicos.forEach(tipo => {
            const option = document.createElement("option");
            option.value = tipo.toLowerCase();
            option.textContent = tipo;
            typeSelect.appendChild(option);
        });
    }

    cargarDatosInmobiliaria();

    const btnContact = document.getElementById("btn-contact-agent");
    const contactForm = document.getElementById("contactForm");
    const formError = document.getElementById("form-error");

    if (btnContact && contactForm) {
        btnContact.addEventListener("click", (e) => {
            e.preventDefault();
            const nombre = document.getElementById("input-name").value.trim();
            const apellido = document.getElementById("input-surname").value.trim();
            const email = document.getElementById("input-email").value.trim();

            if (!nombre || !apellido || !email) {
                mostrarError("Por favor, rellena todos los campos obligatorios.");
                return;
            }
            if (!email.includes("@")) {
                mostrarError("El formato del correo electrónico no es válido.");
                return;
            }

            if (formError) formError.classList.add("hidden");
            alert(`¡Gracias, ${nombre}! Tu solicitud ha sido registrada.`);
            contactForm.reset();
        });
    }

    function mostrarError(mensaje) {
        if (formError) {
            formError.textContent = mensaje;
            formError.classList.remove("hidden");
        }
    }
});