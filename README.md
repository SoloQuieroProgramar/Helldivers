# HELLDIVERS II — Strategic Interface

# Integrantes
- Sergio Mina Duque

# Propuesta gráfica
- Diseño implementado directamente en código.
- Estética: Terminal militar, paleta negro/blanco/amarillo #FFD700.
- Fuentes: Black Ops One + Share Tech Mono.

# Deploy
- (agregar link Netlify)

---

## Tecnologías
 React + Vite
- Firebase Auth — Login y Registro
- Firestore — Armas, Biomas, Misiones
- Firebase Realtime DB — Cola de suministros en tiempo real
- React Router DOM — Navegación SPA
- SASS Modules — Estilos por componente

---

# Estructuras de Datos implementadas

| Estructura | Archivo | Uso en la app |
| *Trie* | `helpers/dataStructures/Trie.js` | Búsqueda de armas por prefijo en el Arsenal |
| *MaxHeap* | `helpers/dataStructures/MaxHeap.js` | Top 3 armas más costosas en el Arsenal |
| *Grafo* | `helpers/dataStructures/Graph.js` | Mapa de biomas con conexiones y recorrido BFS/DFS |
| *Cola (Queue)**| `helpers/dataStructures/Queue.js` | Cola FIFO de solicitudes de suministro en tiempo real |
| *Lista Enlazada* | `helpers/dataStructures/LinkedList.js` | Historial cronológico de misiones por Helldiver |

# ¿Por qué estas estructuras?

- *Trie*: permite buscar armas por prefijo en O(m) donde m es la longitud del prefijo, mucho más eficiente que filtrar arrays para un buscador en tiempo real.
- **MaxHeap*: extrae el top K de armas por costo en O(K log N) sin necesidad de ordenar todo el array.
- *Grafo*: los biomas del juego tienen relaciones de adyacencia natural (se puede viajar entre planetas conectados). BFS/DFS permiten explorar rutas de misión.
- *Cola*: los suministros deben despacharse en orden de llegada (FIFO), garantizando equidad entre operativos.
- *Lista Enlazada*: el historial de misiones se inserta siempre al inicio (más reciente primero) en O(1), ideal para un log cronológico.

---

# Instalación

```bash
npm create vite@latest helldivers-app -- --template react
cd helldivers-app
npm install firebase react-router-dom sass
```

1. Copia `.env.example` a `.env` y llena con tus credenciales de Firebase.
2. `npm run dev`

# Deploy en Netlify

1. Push a GitHub
2. Conectar repo en [netlify.com](https://netlify.com)
3. Build command: `npm run build`
4. Publish directory: `dist`
5. Agregar variables de entorno en Netlify (las mismas del `.env`)

El archivo `netlify.toml` ya configura el redirect para SPA routing.
