# Gestión de Cuentas Bancarias - Laboratorio 3

Proyecto académico para el curso de **Laboratorio de Ingeniería del Software III** de la Universidad del Cauca. Es una aplicación web para la gestión de empresas, personas y cuentas bancarias, desarrollada desde cero con HTML, CSS y JavaScript puro.

## Autor
Ana Sofia Arango Yanza

---
## Link github pages

https://sofii141.github.io/LIS_L3-Gestion-Cuentas/

## Vista de la Aplicación

Una vista general del layout de la aplicación, mostrando la distribución de los formularios y la sección de resultados.

<img width="1595" height="780" alt="image" src="https://github.com/user-attachments/assets/9b7483ac-02ce-4685-ab1a-c98d264a6f8e" />

---

### Galería de Componentes

| Formularios de Registro | Tabla y Estadísticas |
| :----------------------------------------------------------: | :----------------------------------------------------------: |
| _Formularios para ingresar empresas, personas y cuentas._ | _Tabla con datos y el panel de estadísticas en funcionamiento._ |
| <img width="575" alt="image" src="https://github.com/user-attachments/assets/e88791ea-d042-4375-bf60-d2f85f1ead38" /> | <img width="663" alt="image" src="https://github.com/user-attachments/assets/f635f5d1-80c0-4c9d-b215-a12091192918" /> |

---

## Características Principales

-   **Registro de Empresas:** Permite añadir nuevas empresas con NIT, nombre y dirección.
-   **Registro de Personas:** Permite crear personas y asociarlas a una empresa existente.
-   **Creación de Cuentas:** Permite registrar cuentas de ahorros o corrientes y vincularlas a una persona.
-   **Visualización de Datos:** Muestra una tabla con todas las cuentas, incluyendo los datos de la persona y la empresa asociada.
-   **Panel de Estadísticas:** Calcula y muestra métricas clave como el número total de cuentas, saldos totales por tipo de cuenta y el saldo promedio general.

## Arquitectura del Proyecto

El proyecto sigue una estricta **arquitectura de software en capas** para separar responsabilidades y facilitar la mantenibilidad:

1.  **Capa de Presentación (`capaDePresentacion`):** Contiene el `index.html` (la interfaz de usuario), los estilos `css` y los scripts `js` que manejan la lógica de la vista y los eventos del DOM.
2.  **Capa de Servicios/Fachada (`fachadaServices`):** Actúa como un intermediario entre la presentación y la lógica de datos. Orquesta las operaciones y contiene la lógica de negocio principal.
3.  **Capa de Acceso a Datos:**
    -   **Repositorios (`repositorios`):** Simulan una base de datos en memoria. Se encargan de almacenar y gestionar las listas de entidades.
    -   **Entidades (`entitys`):** Clases (`Empresa`, `Persona`, `Cuenta`) que modelan los datos fundamentales de la aplicación.

## Tecnologías Utilizadas

-   **HTML5:** Para la estructura semántica del contenido.
-   **CSS3:** Para el diseño visual, utilizando un layout moderno con CSS Grid y Flexbox.
-   **JavaScript (ES6+):** Para toda la lógica de la aplicación, sin usar frameworks ni librerías externas (Vanilla JS).

---
