# DATA STORYTELLING LAB

Laboratorio visual e interactivo de Business Analytics en español para clases virtuales, inspirado en *Storytelling with Data* (Cole Nussbaumer Knaflic) y orientado al flujo de trabajo con Google Sheets, Looker Studio y Tableau.

## Módulos de la experiencia (120 minutos)

1. **Inicio e Historia**: comparación visual inicial y línea de tiempo histórica con láminas originales (Nippur, Nicole Oresme, John Snow, William Playfair, Florence Nightingale y Charles Joseph Minard).
2. **Principios y Color**: los 8 principios de Storytelling with Data, psicología y teoría del color, simulador de daltonismo y laboratorio interactivo unificado (estructura, eje Y, ruido, paletas y contraste).
3. **Elección del gráfico**: mapeo por objetivo analítico (incluyendo Cascada y Treemap) y galería *Antes y después*.
4. **Dashboards**: principios de diseño orientados al negocio y exploración en vivo del dashboard empresarial de Andes Commerce S.A.
5. **Predicción**: pipeline predictivo iterativo de 6 etapas y análisis de matriz de confusión / costo del error (caso StreamNow).
6. **Desafío final**: auditoría visual de un tablero defectuoso y resolución del caso comercial con descarga de informe en Markdown.

## Desarrollo local

```bash
npm install
npm run dev
```

La aplicación corre en `http://localhost:3000`.

### Verificación de compilación y tipos

```bash
npm run lint
npm run build
```

## Subir a GitHub

```bash
git init -b main
git add .
git commit -m "Initial commit: Data Storytelling Lab"
git remote add origin https://github.com/<tu-usuario>/<tu-repositorio>.git
git push -u origin main
```

## Deploy en Vercel

1. Ingresá a [vercel.com/new](https://vercel.com/new) e importá tu repositorio de GitHub.
2. Vercel detectará automáticamente **Vite** gracias a `vercel.json`:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. No requiere variables de entorno ni backend externo: todas las visualizaciones, láminas históricas y estado del alumno funcionan directamente en el navegador.
4. Hacé clic en **Deploy**.
