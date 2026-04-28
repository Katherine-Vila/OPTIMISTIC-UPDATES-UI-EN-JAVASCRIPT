let tareas = [];
const lista = document.getElementById("listaTareas");
const btnAgregar = document.getElementById("btnAgregar");

// Renderizar tareas
function renderizar() {
    lista.innerHTML = "";

    tareas.forEach(t => {
        const li = document.createElement("li");
        li.textContent = t.texto;

        const btn = document.createElement("button");
        btn.textContent = "Eliminar";
        btn.onclick = () => eliminarTarea(t.id);

        li.appendChild(btn);
        lista.appendChild(li);
    });
}

// Simulación de servidor con latencia y error
function simularServidor() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            Math.random() < 0.3 ? reject("Error") : resolve("OK");
        }, 1500);
    });
}

// AGREGAR (Optimistic UI)
btnAgregar.addEventListener("click", agregarTarea);

async function agregarTarea() {
    const input = document.getElementById("inputTarea");
    const texto = input.value.trim();

    if (!texto) return;

    const nueva = { id: Date.now(), texto };

    // 1. Actualización inmediata
    tareas.push(nueva);
    renderizar();
    input.value = "";

    try {
        // 2. Petición al servidor
        await simularServidor();
    } catch (error) {
        // 3. Rollback
        tareas = tareas.filter(t => t.id !== nueva.id);
        renderizar();
        alert("Error al agregar tarea");
    }
}

// ELIMINAR (Optimistic UI)
async function eliminarTarea(id) {
    const copia = [...tareas];

    // 1. Eliminación inmediata
    tareas = tareas.filter(t => t.id !== id);
    renderizar();

    try {
        // 2. Petición al servidor
        await simularServidor();
    } catch (error) {
        // 3. Rollback
        tareas = copia;
        renderizar();
        alert("Error al eliminar tarea");
    }
}