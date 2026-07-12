# 🩺 Reserva Médica — App Angular 18 (EVA03)

Aplicación web de **reserva de horas médicas** desarrollada en **Angular 18** con **Bootstrap 5**.
Corresponde al **Grupo 1 — Temática: Reserva Médica**.

Incluye: Login funcional, navegación con Navbar, formulario con validaciones,
almacenamiento con `localStorage`, visualización de reservas y componente About.

---

## ✅ Requisitos previos

Debes tener instalado (ver el "Manual de Instalación"):

- **Node.js** (v18 o superior)
- **Angular CLI 18** → se instala con:
  ```bash
  npm install -g @angular/cli@18
  ```

---

## ▶️ Cómo ejecutar el proyecto (PASO A PASO)

1. Abre una terminal **dentro de la carpeta del proyecto** (donde está el `package.json`).

2. Instala las dependencias (esto crea la carpeta `node_modules`, incluye Bootstrap):
   ```bash
   npm install
   ```

3. Levanta el servidor de desarrollo:
   ```bash
   ng serve -o
   ```
   > La opción `-o` abre el navegador automáticamente en `http://localhost:4200`.

4. ¡Listo! La app se abre en el navegador.

---

## 🔑 Datos para probar el Login

| Campo    | Valor      |
|----------|------------|
| Usuario  | `paciente` |
| Clave    | `1234`     |

Al ingresar correctamente, la app **redirige** al formulario de reserva.
Si las credenciales son incorrectas, muestra un mensaje de error.

---

## 🧭 Funcionalidades y dónde ver cada requisito

| Requisito de la pauta          | Dónde está |
|--------------------------------|------------|
| **Login con validación**       | `src/app/components/inicio/` |
| **Navbar con navegación**      | `src/app/components/navbar/` |
| **Formulario con validaciones**| `src/app/components/reserva/` |
| **localStorage**               | `reserva.component.ts` (guarda y recupera las reservas) |
| **Visualización de datos**     | Tabla de reservas en `reserva.component.html` |
| **Componente About temático**  | `src/app/components/about/` |
| **Estilo Bootstrap**           | Registrado en `angular.json` + clases en todas las vistas |
| **Rutas**                      | `src/app/app.routes.ts` |

> Extra: la ruta `/reserva` está protegida con un **guard** (`src/app/guards/auth.guard.ts`):
> si no has iniciado sesión, te devuelve al login.

---

## 🌿 BONUS: Trabajo con branches y merge en GitHub (+5 pts)

La pauta da 5 puntos extra si **ambos integrantes trabajan en branches diferentes**
y hacen un **merge exitoso**. Aquí van los comandos:

### 1. Crear el repositorio y subir el proyecto (integrante 1)
```bash
git init
git add .
git commit -m "Proyecto base: reserva médica en Angular 18"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/reserva-medica-angular.git
git push -u origin main
```

### 2. Cada integrante trabaja en su propia rama
```bash
# Integrante 1
git checkout -b carlos-login
# ...hace cambios, luego:
git add .
git commit -m "Mejoras en el login"
git push -u origin carlos-login
```
```bash
# Integrante 2 (en su equipo, tras clonar el repo)
git checkout -b companero-about
# ...hace cambios, luego:
git add .
git commit -m "Mejoras en el About"
git push -u origin companero-about
```

### 3. Hacer el merge a la rama principal
```bash
git checkout main
git merge carlos-login
git merge companero-about
git push origin main
```
> También pueden hacer el merge mediante **Pull Requests** desde la web de GitHub.

---

## 📁 Estructura del proyecto

```
reserva-medica-angular/
├── angular.json          # Config Angular + Bootstrap
├── package.json          # Dependencias
├── tsconfig*.json        # Config TypeScript
└── src/
    ├── index.html
    ├── main.ts
    ├── styles.css        # Estilos globales (tema médico)
    └── app/
        ├── app.component.*      # Layout raíz (navbar + router-outlet)
        ├── app.config.ts        # Providers (router)
        ├── app.routes.ts        # Rutas
        ├── guards/
        │   └── auth.guard.ts    # Protege /reserva
        └── components/
            ├── navbar/          # Barra de navegación
            ├── inicio/          # Login
            ├── reserva/         # Formulario + localStorage + tabla
            └── about/           # Información de la app
```
