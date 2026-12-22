export type Country = 'US' | 'CO'
export type Ride = 'walk' | 'bike' | 'bus'
export interface Building { id: string; name: string; x: number; z: number; w: number; d: number; floors: number; color: string }
export interface Home { id: string; b: string; floor: number; col: number; kind: 'Room' | 'Studio' | 'Shared flat'; people: number; m2: number; rent: Record<Country, number>; bills: Record<Country, number>; included: boolean; faces: 'east' | 'west'; noise: 0 | 1 | 2; furnished: boolean; verified: boolean; note: string }

export const GATE = { x: 1.2, z: 1.2 }
export const BUILDINGS: Building[] = [
  { id: 'coral', name: 'Coral House', x: -8.5, z: -5.7, w: 2.2, d: 2, floors: 9, color: '#ff7a59' }, { id: 'saffron', name: 'Saffron Tower', x: -5.1, z: -6, w: 2, d: 1.9, floors: 13, color: '#ffc23d' },
  { id: 'lagoon', name: 'Lagoon Court', x: -8.4, z: -1.9, w: 2.4, d: 1.9, floors: 6, color: '#22c1c3' }, { id: 'rosa', name: 'Casa Rosa', x: -5, z: -1.9, w: 1.9, d: 1.9, floors: 8, color: '#ff5c9a' },
  { id: 'cobalt', name: 'Cobalt Lofts', x: 8.2, z: -5.6, w: 2.2, d: 2, floors: 11, color: '#4a8dff' }, { id: 'mint', name: 'Mint Yard', x: 8.2, z: -1.8, w: 2.3, d: 1.9, floors: 5, color: '#3ddc97' },
  { id: 'terra', name: 'Terra Block', x: -8.4, z: 4.7, w: 2.3, d: 2, floors: 7, color: '#ff9142' }, { id: 'violet', name: 'Violet Rooms', x: -5, z: 5.4, w: 1.9, d: 1.9, floors: 10, color: '#a07bff' },
  { id: 'lemon', name: 'Lemon Walk', x: 2.9, z: 5.8, w: 1.9, d: 1.8, floors: 6, color: '#ffe066' }, { id: 'ruby', name: 'Ruby Heights', x: 8.2, z: 4.7, w: 2.2, d: 2, floors: 12, color: '#ff4d6d' } ]
const h = (id: string, b: string, floor: number, col: number, kind: Home['kind'], people: number, m2: number, us: number, co: number, bu: number, bc: number, included: boolean, faces: Home['faces'], noise: Home['noise'], furnished: boolean, verified: boolean, note: string): Home => ({ id, b, floor, col, kind, people, m2, rent: { US: us, CO: co }, bills: { US: bu, CO: bc }, included, faces, noise, furnished, verified, note })
/** Invented listings. Price levels follow published 2026 ranges for rooms and studios near universities. */
export const HOMES: Home[] = [
  h('c1', 'coral', 6, 1, 'Room', 4, 12, 590, 720000, 70, 95000, false, 'east', 0, true, true, 'Quiet street, four students, one very serious chore chart.'),
  h('c2', 'coral', 3, 0, 'Shared flat', 3, 18, 690, 850000, 65, 90000, false, 'west', 1, false, true, 'Big living room. Bring a desk.'),
  h('s1', 'saffron', 10, 2, 'Studio', 1, 27, 1120, 1450000, 110, 180000, false, 'east', 0, true, true, 'Above the noise, with a kitchen that is only yours.'),
  h('s2', 'saffron', 4, 0, 'Room', 3, 13, 720, 880000, 0, 0, true, 'west', 1, true, true, 'Bills and internet are already in the price.'),
  h('l1', 'lagoon', 2, 1, 'Room', 5, 11, 520, 600000, 60, 85000, false, 'west', 1, false, false, 'Cheapest on the map. The owner has not been checked yet.'),
  h('l2', 'lagoon', 5, 2, 'Shared flat', 2, 22, 780, 960000, 80, 110000, false, 'east', 0, true, true, 'Two bedrooms, one flatmate, a balcony for both.'),
  h('r1', 'rosa', 7, 1, 'Studio', 1, 24, 1190, 1520000, 95, 170000, false, 'east', 1, true, true, 'You can leave home at 7:50 for an 8:00 class.'),
  h('r2', 'rosa', 2, 0, 'Room', 3, 12, 810, 980000, 70, 95000, false, 'west', 2, true, true, 'Close to everything, including the bar downstairs.'),
  h('k1', 'cobalt', 9, 1, 'Studio', 1, 32, 1290, 1680000, 120, 190000, false, 'west', 0, true, true, 'The best sunset in the city.'),
  h('k2', 'cobalt', 3, 2, 'Shared flat', 3, 19, 670, 830000, 70, 95000, false, 'east', 1, true, true, 'Laundry in the building and a study room on the roof.'),
  h('m1', 'mint', 3, 1, 'Room', 4, 14, 740, 900000, 0, 0, true, 'east', 0, true, true, 'Courtyard, bikes and a cat called Tax.'),
  h('t1', 'terra', 5, 1, 'Shared flat', 3, 20, 610, 740000, 75, 100000, false, 'west', 1, false, true, 'More space for less, if you do not mind the ride.'),
  h('v1', 'violet', 8, 1, 'Room', 2, 15, 760, 930000, 70, 95000, false, 'east', 0, true, true, 'One flatmate, and she studies nights.'),
  h('v2', 'violet', 2, 0, 'Studio', 1, 21, 980, 1240000, 100, 160000, false, 'west', 2, false, true, 'Small, honest, and on the bus line.'),
  h('e1', 'lemon', 4, 1, 'Studio', 1, 26, 1240, 1600000, 0, 0, true, 'west', 1, true, true, 'Across the park from campus. Everything included.'),
  h('e2', 'lemon', 2, 0, 'Room', 3, 13, 850, 1040000, 65, 90000, false, 'east', 1, true, true, 'Three minutes from coffee, five from class.'),
  h('u1', 'ruby', 11, 1, 'Shared flat', 2, 24, 880, 1090000, 85, 115000, false, 'west', 0, true, true, 'Twelfth floor, two desks, one enormous window.'),
  h('u2', 'ruby', 5, 0, 'Room', 4, 12, 560, 680000, 65, 90000, false, 'east', 2, true, true, 'Cheap because the avenue does not sleep.') ]

export const RANGE = { US: { min: 500, max: 1600, step: 10, start: 820 }, CO: { min: 600000, max: 2100000, step: 10000, start: 1050000 } }
const NET = { US: 45, CO: 90000 }, FARE = { walk: { US: 0, CO: 0 }, bike: { US: 12, CO: 25000 }, bus: { US: 70, CO: 150000 } }
export const money = (n: number, c: Country) => c === 'US' ? '$' + Math.round(n).toLocaleString('en-US') : '$' + (Math.round(n / 1000) * 1000).toLocaleString('es-CO')
export const of = (id: string) => BUILDINGS.find(b => b.id === id)!
/** Walks the streets, not the crow's line: door, side street, avenue, campus gate. */
export function route(b: Building): [number, number][] { const v = [-2.6, 5].reduce((a, r) => Math.abs(r - b.x) < Math.abs(a - b.x) ? r : a); return [[b.x, b.z + b.d / 2 + .35], [v, b.z + b.d / 2 + .35], [v, GATE.z], [GATE.x, GATE.z], [GATE.x, -1.6]] }
const len = (p: [number, number][]) => p.slice(1).reduce((s, q, i) => s + Math.hypot(q[0] - p[i][0], q[1] - p[i][1]), 0)
export function minutes(b: Building, r: Ride) { const w = len(route(b)) * 1.75; return Math.max(3, Math.round(r === 'walk' ? w : r === 'bike' ? w / 2.8 : w / 3.6 + 5)) }
export interface Cost { rent: number; bills: number; net: number; ride: number; total: number }
export function cost(x: Home, c: Country, r: Ride): Cost { const rent = x.rent[c], bills = x.included ? 0 : x.bills[c], net = x.included ? 0 : NET[c] / x.people, ride = FARE[r][c]; return { rent, bills, net, ride, total: rent + bills + net + ride } }
