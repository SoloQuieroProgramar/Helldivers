# Bloque 6 — Firebase Real + Tiempo Real

## Archivos que reemplazan o son nuevos

### Nuevos
- `src/hooks/useCollection.js` — CRUD Firestore
- `src/hooks/useRealTimeCollection.js` — CRUD Realtime DB
- `src/context/ResourcesContext.jsx` — Context global de recursos

### Reemplazan versiones anteriores
- `src/hooks/useArsenal.js` — ahora lee de Firestore
- `src/hooks/useMap.js` — ahora lee de Firestore
- `src/hooks/useResources.js` — ahora usa Firestore + Realtime DB
- `src/pages/Resources/Resources.jsx` — usa ResourcesContext
- `src/main.jsx` — agrega ResourcesProvider

### Reglas de seguridad (pegar en Firebase Console)
- `firestore.rules` → Firestore > Reglas
- `database.rules.json` → Realtime Database > Reglas

---

## Configuración en Firebase Console

### 1. Firestore
1. Firebase Console → Firestore Database → Crear base de datos
2. Seleccionar modo producción
3. Pegar contenido de `firestore.rules` en la pestaña Reglas

### 2. Realtime Database
1. Firebase Console → Realtime Database → Crear base de datos
2. Pegar contenido de `database.rules.json` en la pestaña Reglas
3. Copiar la URL de la base de datos y ponerla en `.env` como `VITE_FIREBASE_DATABASE_URL`

### 3. Seed (opcional — poblar Firestore con datos iniciales)
```bash
node seed.js
```

---

## Cómo fluye la data

```
Arsenal    → useArsenal    → useCollection('weapons')   → Firestore
Mapa       → useMap        → useCollection('biomes')    → Firestore
Misiones   → useResources  → useCollection('missions')  → Firestore
Cola       → useResources  → useRealTimeCollection      → Realtime DB (tiempo real)
```

La Cola de Suministros usa **Realtime Database** — cualquier cambio
se refleja instantáneamente en todos los clientes conectados.
