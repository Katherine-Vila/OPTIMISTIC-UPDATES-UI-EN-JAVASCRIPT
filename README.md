# 🧠 Optimistic Updates UI - Lista de Tareas

Aplicación web desarrollada en JavaScript que implementa el enfoque de **Optimistic Updates UI**, permitiendo actualizar la interfaz de usuario de manera inmediata sin esperar la respuesta del servidor.

---

## 📌 Descripción

Este proyecto consiste en una lista de tareas interactiva donde el usuario puede:

- Agregar tareas
- Eliminar tareas
- Visualizar tareas en tiempo real

La aplicación simula la comunicación con un servidor utilizando asincronismo (`async/await` y `setTimeout`), aplicando el enfoque optimista para mejorar la experiencia del usuario.

---

## ⚙️ Tecnologías utilizadas

- HTML
- CSS
- JavaScript (Vanilla)
- Async/Await
- Promises

---

## 🚀 Características principales

- ✔ Actualización inmediata de la interfaz (Optimistic UI)
- ✔ Manejo de asincronismo
- ✔ Simulación de latencia de servidor
- ✔ Implementación de rollback en caso de error
- ✔ Interfaz simple y funcional

---

## 🔄 Funcionamiento

1. El usuario realiza una acción (agregar o eliminar tarea)
2. La interfaz se actualiza inmediatamente
3. Se ejecuta una petición simulada al servidor
4. Si ocurre un error, se revierte el cambio (rollback)

---

## ⚖️ Comparación de enfoques

| Criterio | Tradicional | Optimistic UI |
|----------|------------|---------------|
| Tiempo de respuesta | Alto | Bajo |
| Fluidez | Baja | Alta |
| Experiencia usuario | Regular | Excelente |
| Complejidad | Baja | Media |

---

## 🖥️ Evidencia del funcionamiento

### 📷 Interfaz inicial
(<img width="547" height="300" alt="image" src="https://github.com/user-attachments/assets/53394b46-db8d-4d1b-8215-ffcae7b96e32" />
)

---

### ➕ Agregar tarea
(<img width="520" height="352" alt="image" src="https://github.com/user-attachments/assets/0d3ea149-09cc-4048-88a9-8cc6cc079c5a" />
)

---

### ❌ Eliminar tarea
(<img width="522" height="338" alt="image" src="https://github.com/user-attachments/assets/9d9b2a8d-862d-4275-a642-39ab80958e7f" />
)

---

### ⚠️ Error y rollback
(<img width="638" height="533" alt="image" src="https://github.com/user-attachments/assets/73f02321-5e66-4114-b405-d366c24995af" />
)

---

