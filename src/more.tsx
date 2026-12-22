import { useState } from 'react'
import { BUILDINGS, cost, HOMES, minutes, money, of, type Building, type Country, type Home, type Ride } from './data'

const NOISE = ['Quiet street', 'Some street noise', 'Loud at night']
type Base = { c: Country; ride: Ride; budget: number; open: (id: string) => void }

/** The building the home is in, with its own window lit. */
export function Facade({ b, floor, col, all, gone }: { b: Building; floor?: number; col?: number; all?: number; gone?: boolean }) {
  const W = 120, fh = 17, H = b.floors * fh + 30
  return <svg className="facade" viewBox={`-6 -14 ${W + 26} ${H + 14}`} role="img" aria-label={floor ? `${b.name}, floor ${floor}` : b.name}>
    <path d={`M${W} 0l14-10v${H}l-14 10z`} fill={b.color} style={{ filter: 'brightness(.68)' }} /><path d={`M0 0l14-10h${W}l-14 10z`} fill={b.color} style={{ filter: 'brightness(1.18)' }} /><rect width={W} height={H} fill={b.color} />
    {Array.from({ length: b.floors }, (_, k) => b.floors - k).map((f, r) => [0, 1, 2].map(x => { const on = all !== undefined ? f <= all : f === floor && x === col; return <rect key={f + '-' + x} x={13 + x * 34} y={9 + r * fh} width="26" height="10" rx="2" fill={on ? '#ffe27a' : '#1b1145'} opacity={on ? 1 : .55} stroke={on && all === undefined ? '#fff' : 'none'} strokeWidth="3" /> }))}
    <rect x="48" y={H - 19} width="24" height="19" rx="2" fill={gone ? '#ffe27a' : '#1b1145'} /></svg>
}

function Bill({ c, ride, open }: Base) {
  const pick = ['c1', 'v2', 'm1'], [id, setId] = useState('c1'), [n, setN] = useState(1), h = HOMES.find(x => x.id === id)!, k = cost(h, c, ride)
  const parts = ([['Rent', k.rent, '#5b3bd6', 'The number in the ad.'], ['Power, gas and water', k.bills, '#ff7a59', 'Your share of what the building uses.'], ['Internet', k.net, '#22b5c3', `Split by ${h.people === 1 ? 'nobody. You live alone.' : `${h.people} people.`}`], [ride === 'bus' ? 'Bus pass' : 'Bike upkeep', k.ride, '#ffc23d', 'Because class is not next door.']] as const).filter(p => p[1] > 0)
  const seen = parts.slice(0, n), sum = seen.reduce((a, p) => a + p[1], 0)
  return <section className="bill" id="bill"><div><h2>The ad shows you one floor of the bill.</h2><p className="lead">Tap to add what comes after the rent.</p>
    <div className="pickh" role="radiogroup" aria-label="Home">{pick.map(q => { const x = HOMES.find(z => z.id === q)!; return <button key={q} role="radio" aria-checked={q === id} onClick={() => { setId(q); setN(1) }}>{x.kind} in {of(x.b).name}</button> })}</div>
    <div className="sum"><small>{n >= parts.length ? 'What you really pay' : n === 1 ? 'What the ad says' : 'So far'}</small><b aria-live="polite">{money(sum, c)}</b></div>
    {n < parts.length ? <button className="btn" onClick={() => setN(n + 1)}>Add {parts[n][0].toLowerCase()}</button> : <button className="btn" onClick={() => open(id)}>See it on the map</button>}</div>
    <ol className="tower">{seen.map(([t, v, col, why]) => <li key={id + t} style={{ background: col, height: `${Math.max(76, v / k.total * 420)}px` }}><span><b>{t}</b>{why}</span><strong>{money(v, c)}</strong></li>)}{parts.slice(n).map(([t, v], i) => <li key={id + t + 'g'} className="ghost" style={{ height: `${Math.max(76, v / k.total * 420)}px` }}><button onClick={() => setN(n + i + 1)}>Not in the ad</button></li>)}</ol></section>
}

const FILTERS: [string, string, (h: Home, fits: boolean) => boolean][] = [['fit', 'Fits my budget', (_, f) => f], ['solo', 'Just me', h => h.people === 1], ['quiet', 'Quiet', h => h.noise === 0], ['furn', 'Furnished', h => h.furnished], ['inc', 'Bills included', h => h.included]]
function Homes({ c, ride, budget, open, saved, save }: Base & { saved: string[]; save: (id: string) => void }) {
  const [on, setOn] = useState<string[]>([]), [full, setFull] = useState(false), list = HOMES.map(h => ({ h, k: cost(h, c, ride) })).filter(({ h, k }) => FILTERS.every(([id, , f]) => !on.includes(id) || f(h, k.total <= budget))).sort((a, b) => a.k.total - b.k.total), show = full ? list : list.slice(0, 6)
  return <section className="homes" id="homes"><div className="head"><h2>Eighteen homes, real price first.</h2><p className="lead">Sorted by what leaves your account, with your {money(budget, c)} in mind.</p></div>
    <div className="filt">{FILTERS.map(([id, t]) => <button key={id} aria-pressed={on.includes(id)} onClick={() => setOn(o => o.includes(id) ? o.filter(x => x !== id) : [...o, id])}>{t}</button>)}<span aria-live="polite">{list.length} {list.length === 1 ? 'home' : 'homes'}</span></div>
    {list.length ? <ul className="grid">{show.map(({ h, k }) => { const b = of(h.b), left = budget - k.total; return <li key={h.id}><button className="art" style={{ background: `color-mix(in srgb,${b.color} 26%,#fff)` }} onClick={() => open(h.id)} aria-label={`See ${h.kind} in ${b.name} on the map`}><Facade b={b} floor={h.floor} col={h.col} /><i className={left >= 0 ? 'ok' : ''}>{left >= 0 ? `${money(left, c)} left` : `${money(-left, c)} over`}</i></button>
      <div className="inf"><div><h3>{h.kind}, {b.name}</h3><p>{minutes(b, ride)} min to class. {NOISE[h.noise]}.</p></div><div className="pr"><b>{money(k.total, c)}</b>{k.total > k.rent && <s>{money(k.rent, c)}</s>}</div></div><button className="keep" aria-pressed={saved.includes(h.id)} onClick={() => save(h.id)}>{saved.includes(h.id) ? 'Saved' : 'Save'}</button></li> })}</ul>
      : <div className="none"><p>No home has all of that.</p><button className="btn" onClick={() => setOn([])}>Clear the filters</button></div>}
    {list.length > 6 && <button className="btn more" onClick={() => setFull(!full)}>{full ? 'Show fewer' : `Show the other ${list.length - 6}`}</button>}</section>
}

function Compare({ c, ride, open }: Base) {
  const [ids, set] = useState(['c1', 's2']), H = ids.map(i => HOMES.find(h => h.id === i)!), K = H.map(h => cost(h, c, ride)), y = (K[1].total - K[0].total) * 10, best = y === 0 ? -1 : y > 0 ? 0 : 1
  const rows: [string, (string | number)[], number][] = [['Advertised rent', K.map(k => money(k.rent, c)), Math.sign(K[1].rent - K[0].rent)], ['Real cost', K.map(k => money(k.total, c)), Math.sign(y)], ['To class', H.map(h => `${minutes(of(h.b), ride)} min`), Math.sign(minutes(of(H[1].b), ride) - minutes(of(H[0].b), ride))], ['Your space', H.map(h => `${h.m2} m²`), Math.sign(H[0].m2 - H[1].m2)], ['Sharing with', H.map(h => h.people === 1 ? 'Nobody' : `${h.people - 1} ${h.people === 2 ? 'person' : 'people'}`), 0], ['Noise', H.map(h => NOISE[h.noise]), Math.sign(H[1].noise - H[0].noise)]]
  return <section className="versus" id="compare"><h2>{best < 0 ? 'They cost the same.' : <>{of(H[best].b).name} saves you {money(Math.abs(y), c)} a school year.</>}</h2>
    <div className="vs">{[0, 1].map(s => <div key={s} className={'side s' + s}><label>{s ? 'Against' : 'Compare'}<select value={ids[s]} onChange={e => set(v => v.map((x, i) => i === s ? e.target.value : x))}>{HOMES.map(h => <option key={h.id} value={h.id} disabled={h.id === ids[1 - s]}>{h.kind}, {of(h.b).name}, floor {h.floor}</option>)}</select></label><Facade b={of(H[s].b)} floor={H[s].floor} col={H[s].col} /><button className="link" onClick={() => open(ids[s])}>See it on the map</button></div>)}
      <table><tbody>{rows.map(([t, v, w]) => <tr key={t}><td className={w > 0 ? 'win' : ''}>{v[0]}</td><th scope="row">{t}</th><td className={w < 0 ? 'win' : ''}>{v[1]}</td></tr>)}</tbody></table></div><p className="small">A school year here is ten months.</p></section>
}

const CHECKS: [string, string][] = [['I have been inside', 'Photos can be from another flat, or from 2014.'], ['I met the owner, or saw their ID', 'And the name matches the contract.'], ['The contract has the full address', 'With the room, not only the building.'], ['The deposit is written down', 'How much, and the date it comes back.'], ['I know which bills are mine', 'Ask for last month’s, not an estimate.'], ['I tried the water and the lock', 'It takes one minute and nobody does it.']]
function Safe() {
  const [ok, set] = useState<number[]>([]), b = { ...BUILDINGS[0], floors: 6, name: 'Your building', color: '#ff7a59' }, done = ok.length === CHECKS.length
  return <section className="safe" id="safe"><div className="sb"><Facade b={b} all={ok.length} gone={done} /></div><div><h2>{done ? 'All lit. Now you can pay.' : 'Light the building before you pay.'}</h2><p className="lead">One floor for each thing you checked. If one stays dark, keep your money.</p>
    <ul>{CHECKS.map(([t, w], i) => <li key={t}><button role="checkbox" aria-checked={ok.includes(i)} onClick={() => set(o => o.includes(i) ? o.filter(x => x !== i) : [...o, i])}><i aria-hidden /><span><b>{t}</b>{w}</span></button></li>)}</ul></div></section>
}

export function More(p: Base & { saved: string[]; save: (id: string) => void }) {
  return <main className="more"><Bill {...p} /><Homes {...p} /><Compare {...p} /><Safe />
    <footer><div className="sky" aria-hidden>{BUILDINGS.map((b, i) => <Facade key={b.id} b={b} all={i % 3 ? b.floors - 3 : 2} />)}</div><p className="big">Blok</p><p>Sample homes and prices. A concept by Juan José Holguín.</p><a className="btn" href="#map">Back to the map</a></footer></main>
}
