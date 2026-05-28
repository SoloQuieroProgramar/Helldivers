import { initializeApp } from 'firebase/app'
import { getFirestore, collection, addDoc } from 'firebase/firestore'
import { weapons } from './src/helpers/data/weapons.js'
import { biomes } from './src/helpers/data/biomes.js'

const firebaseConfig = {
  apiKey: process.env.VITE_FIREBASE_API_KEY,
  authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.VITE_FIREBASE_PROJECT_ID,
}

const app = initializeApp(firebaseConfig)
const db = getFirestore(app)

const seed = async () => {
  console.log('Iniciando seed...')

  for (const weapon of weapons) {
    await addDoc(collection(db, 'weapons'), weapon)
    console.log(`✔ Arma agregada: ${weapon.name}`)
  }

  for (const biome of biomes) {
    await addDoc(collection(db, 'biomes'), biome)
    console.log(`✔ Bioma agregado: ${biome.name}`)
  }

  console.log('Seed completado.')
  process.exit(0)
}

seed().catch((err) => {
  console.error('Error en seed:', err)
  process.exit(1)
})
