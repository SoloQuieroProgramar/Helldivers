export const initialSamples = {
  common: 24,
  rare: 11,
  superRare: 3,
}

export const initialMissions = [
  {
    id: 1,
    planet: 'MALEVELON CREEK',
    objective: 'ELIMINATE AUTOMATONS',
    result: 'SUCCESS',
    samples: { common: 4, rare: 2, superRare: 0 },
    duration: '22min',
    date: '2184-03-11',
  },
  {
    id: 2,
    planet: 'ERATA PRIME',
    objective: 'DESTROY TERMINID NEST',
    result: 'SUCCESS',
    samples: { common: 6, rare: 3, superRare: 1 },
    duration: '38min',
    date: '2184-03-12',
  },
  {
    id: 3,
    planet: 'FENRIR III',
    objective: 'ACTIVATE RADAR TOWER',
    result: 'FAILED',
    samples: { common: 2, rare: 0, superRare: 0 },
    duration: '15min',
    date: '2184-03-13',
  },
  {
    id: 4,
    planet: 'CRIMSICA',
    objective: 'EXTRACT CIVILIANS',
    result: 'SUCCESS',
    samples: { common: 5, rare: 2, superRare: 1 },
    duration: '31min',
    date: '2184-03-14',
  },
  {
    id: 5,
    planet: 'HEETH',
    objective: 'DESTROY HIVE GUARD',
    result: 'SUCCESS',
    samples: { common: 7, rare: 4, superRare: 1 },
    duration: '44min',
    date: '2184-03-15',
  },
]

export const initialSupplyQueue = [
  {
    id: 101,
    item: 'RAILGUN AMMO PACK',
    type: 'AMMUNITION',
    priority: 'HIGH',
    requestedBy: 'SGT. WALKER',
    requestedAt: '08:14',
  },
  {
    id: 102,
    item: 'MEDICAL SUPPLIES',
    type: 'MEDICAL',
    priority: 'CRITICAL',
    requestedBy: 'CPL. REYES',
    requestedAt: '08:22',
  },
  {
    id: 103,
    item: 'STRATAGEMS BATTERY',
    type: 'EQUIPMENT',
    priority: 'MEDIUM',
    requestedBy: 'PVT. CHEN',
    requestedAt: '08:35',
  },
  {
    id: 104,
    item: 'FLAMETHROWER FUEL',
    type: 'AMMUNITION',
    priority: 'LOW',
    requestedBy: 'SGT. OKAFOR',
    requestedAt: '08:51',
  },
]
