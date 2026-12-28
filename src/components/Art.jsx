// Original illustrations, drawn in the brand violets. No image files to download.
const V = 'url(#g-v)', F = 'url(#g-f)', N = 'url(#g-n)', P = 'url(#g-p)'
const r = (x, y, w, h, rx = 3, f = '#e6dcfb', { key, ...p } = {}) => <rect key={key} x={x} y={y} width={w} height={h} rx={rx} fill={f} {...p} />
const t = (x, y, s, z = 10, f = '#17161A', w = 700, { key, ...p } = {}) => <text key={key} x={x} y={y} fontSize={z} fill={f} fontWeight={w} {...p}>{s}</text>
const c = (x, y, q, f, { key, ...p } = {}) => <circle key={key} cx={x} cy={y} r={q} fill={f} {...p} />
const ln = (d, s = '#7c3aed', w = 2, { key, ...p } = {}) => <path key={key} d={d} fill="none" stroke={s} strokeWidth={w} strokeLinecap="round" strokeLinejoin="round" {...p} />
const G = ({ x = 0, y = 0, s = 1, a = 0, children }) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>{children}</g>
const M = { fontFamily: 'ui-monospace,Menlo,Consolas,monospace' }

export function Defs() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="g-v" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#5b21b6" /><stop offset=".6" stopColor="#7c3aed" /><stop offset="1" stopColor="#a855f7" /></linearGradient>
        <linearGradient id="g-f" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#a855f7" /><stop offset="1" stopColor="#c026d3" /></linearGradient>
        <linearGradient id="g-n" x1="0" y1="0" x2="1" y2="1"><stop stopColor="#0d0b1e" /><stop offset="1" stopColor="#2e1065" /></linearGradient>
        <linearGradient id="g-p" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#f3edff" /><stop offset="1" stopColor="#d9c8fb" /></linearGradient>
        <linearGradient id="g-a" x1="0" y1="0" x2="0" y2="1"><stop stopColor="#a855f7" stopOpacity=".5" /><stop offset="1" stopColor="#a855f7" stopOpacity="0" /></linearGradient>
        <linearGradient id="g-blade"><stop stopColor="#c026d3" stopOpacity="0" /><stop offset=".35" stopColor="#c026d3" /><stop offset=".68" stopColor="#f0abfc" /><stop offset="1" stopColor="#fff" /></linearGradient>
        <linearGradient id="g-line"><stop stopColor="#c084fc" stopOpacity="0" /><stop offset=".5" stopColor="#e9d5ff" /><stop offset="1" stopColor="#c084fc" stopOpacity=".1" /></linearGradient>
      </defs>
    </svg>
  )
}

/* small objects */
const Shirt = ({ f = V }) => <path d="M14 2 2 9l5 11 5-2v22h26V18l5 2 5-11L36 2c-3 5-19 5-22 0Z" fill={f} />
const Bag = ({ f = F }) => <g><path d="M13 15V11a10 10 0 0 1 20 0v4" fill="none" stroke="#5b21b6" strokeWidth="3" /><path d="M4 14h38l4 31H0Z" fill={f} /><path d="M4 14h38l.8 6H3.2Z" fill="#fff" opacity=".22" /></g>
const Shoe = ({ f = N }) => <g><path d="M1 8c5 5 11 3 14-3l7 2c5 9 11 12 23 14 4 1 5 4 5 8H1Z" fill={f} /><path d="M0 28h51v3a3 3 0 0 1-3 3H3a3 3 0 0 1-3-3Z" fill="#f0abfc" /></g>
const House = ({ s = 1 }) => <G s={s}><path d="M0 44 46 8l46 36v52H0Z" fill="#fff" /><path d="M-8 46 46 3l54 43-7 7-47-37L-1 53Z" fill={V} />{r(36, 62, 20, 34, 2, F)}{r(10, 56, 18, 16, 2, '#c084fc')}{r(64, 56, 18, 16, 2, '#c084fc')}</G>
const Bowl = () => <g>{c(0, 0, 40, '#fff')}{c(0, 0, 33, '#f3edff')}{c(-9, -9, 12, F)}{c(12, -7, 10, '#c084fc')}{c(-5, 13, 11, '#7c3aed')}{c(14, 11, 8, '#f0abfc')}{c(-19, 5, 5, '#5b21b6')}{ln('M-14-14l6 6M9-11l6 5', '#fff', 1.6)}</g>
const Play = ({ x, y, q = 20 }) => <g>{c(x, y, q, '#fff', { opacity: .95 })}<path d={`M${x - q * .27} ${y - q * .42}v${q * .84}l${q * .74}-${q * .42}Z`} fill="#7c3aed" /></g>

/* window frames, drawn at 0,0 */
const Win = ({ children, url }) => <g>{r(0, 0, 380, 250, 12, '#fff')}<path d="M12 0h356a12 12 0 0 1 12 12v10H0V12A12 12 0 0 1 12 0Z" fill="#ede5fd" />{c(13, 11, 3, '#c026d3')}{c(23, 11, 3, '#a855f7')}{c(33, 11, 3, '#7c3aed')}{r(120, 6, 140, 10, 5, '#fff')}{t(190, 13.6, url, 6.4, '#6b6480', 600, { textAnchor: 'middle' })}{children}</g>
const Ph = ({ children, dark }) => <g>{r(0, 0, 124, 252, 22, '#17161A')}{r(5, 5, 114, 242, 18, dark ? '#0d0b1e' : '#fff')}{r(44, 10, 36, 7, 4, '#17161A')}{children}</g>
const nav = (brand, dark) => <g>{t(16, 40, brand, 10.5, dark ? '#fff' : '#17161A', 800)}{[196, 230, 264].map(x => r(x, 34, 22, 4, 2, dark ? '#a78bfa' : '#cfc3e8', { key: x }))}{r(312, 29, 52, 14, 7, V)}{t(338, 38.6, 'Contact', 6.4, '#fff', 700, { textAnchor: 'middle' })}</g>

export const parts = {
  'web-shop': <Win url="norda-store.shop">
    {nav('norda')}{r(10, 50, 360, 112, 9, P)}
    {t(26, 84, 'Linen, made', 19, '#17161A', 800)}{t(26, 104, 'to last.', 19, '#17161A', 800)}{t(26, 120, 'New season shirts and bags', 7.6, '#5d5870', 600)}
    {r(26, 130, 62, 18, 9, V)}{t(57, 141.6, 'Shop now', 7.4, '#fff', 700, { textAnchor: 'middle' })}
    {c(290, 106, 48, '#fff', { opacity: .6 })}<g className="a-bob"><G x={256} y={64} s={1.4}><Shirt /></G></g><G x={318} y={106} s={.8}><Bag /></G>
    {[[10, Shirt, 'Shirt', '$48'], [102, Bag, 'Tote', '$36'], [194, Shoe, 'Runner', '$82'], [286, Shirt, 'Tunic', '$54']].map(([x, O, n, p], i) => <g key={x} className="a-pop" style={{ '--d': i }}>{r(x, 170, 84, 48, 7, '#f3edff')}<G x={x + 24} y={176} s={.78}><O f={i === 3 ? F : undefined} /></G>{t(x + 2, 229, n, 7.6)}{t(x + 82, 229, p, 7.6, '#7c3aed', 800, { textAnchor: 'end' })}{r(x + 2, 235, 46, 3, 2)}</g>)}
  </Win>,
  'web-corporate': <Win url="halden-advisory.com">
    <path d="M0 22h380v136H0Z" fill={N} />{nav('Halden', true)}
    {t(18, 84, 'Advice that', 19, '#fff', 800)}{t(18, 104, 'holds up.', 19, '#fff', 800)}{r(18, 114, 118, 4, 2, '#a78bfa')}{r(18, 122, 92, 4, 2, '#a78bfa')}{r(18, 134, 64, 15, 8, F)}
    {[[214, 74, 34], [252, 52, 40], [296, 84, 30], [330, 62, 36]].map(([x, y, w], i) => <g key={x}>{r(x, y, w, 158 - y, 2, i % 2 ? '#7c3aed' : '#5b21b6')}{[...Array(5)].map((_, j) => [...Array(3)].map((_, k) => y + 8 + j * 15 < 148 && r(x + 5 + k * (w - 10) / 3, y + 8 + j * 15, 5, 8, 1, (i + j + k) % 3 ? '#c084fc' : '#fbe6ff', { key: `${j}${k}` })))}</g>)}
    {['Strategy', 'Finance', 'Operations'].map((n, i) => <g key={n} className="a-pop" style={{ '--d': i }}>{r(16 + i * 118, 170, 110, 66, 8, '#f3edff')}{r(26 + i * 118, 180, 18, 18, 5, V)}{t(26 + i * 118, 212, n, 9)}{r(26 + i * 118, 219, 78, 3)}{r(26 + i * 118, 226, 54, 3)}</g>)}
  </Win>,
  'web-saas': <Win url="weekboard.app">
    {nav('weekboard')}{t(190, 78, 'Run the week from one list', 17, '#17161A', 800, { textAnchor: 'middle' })}{r(110, 87, 160, 4)}{r(156, 99, 68, 17, 9, F)}{t(190, 110, 'Start free trial', 7, '#fff', 700, { textAnchor: 'middle' })}
    {[['Solo', '$0', 40], ['Team', '$12', 146], ['Studio', '$29', 252]].map(([n, p, x], i) => { const m = i === 1; return <g key={n} className="a-pop" style={{ '--d': i }}>{r(x, m ? 126 : 134, 88, m ? 114 : 100, 9, m ? V : '#f3edff')}{t(x + 12, m ? 146 : 154, n, 8.5, m ? '#fff' : '#17161A')}{t(x + 12, m ? 168 : 176, p, 17, m ? '#fff' : '#7c3aed', 800)}{[0, 1, 2].map(j => <g key={j}>{c(x + 15, (m ? 182 : 190) + j * 11, 2.6, m ? '#f0abfc' : '#a855f7')}{r(x + 22, (m ? 180 : 188) + j * 11, 48 - j * 7, 3, 2, m ? '#c4a6ff' : '#cfc3e8')}</g>)}</g> })}
  </Win>,
  'web-business': <Win url="brightline-services.com">
    {nav('Brightline')}{r(0, 52, 380, 198, 0, '#fff')}{t(18, 88, 'Building care,', 18, '#17161A', 800)}{t(18, 108, 'on schedule.', 18, '#17161A', 800)}{[0, 1, 2].map(i => r(18, 120 + i * 9, 150 - i * 24, 4, 2, '#dcd1f0', { key: i }))}
    {['Cleaning', 'Repairs', 'Security'].map((n, i) => <g key={n}>{r(18 + i * 58, 158, 52, 70, 8, '#f3edff')}{c(44 + i * 58, 180, 11, i === 1 ? F : V)}{ln(`M${39 + i * 58} 180l4 4 7-8`, '#fff', 2)}{t(44 + i * 58, 210, n, 7.4, '#17161A', 700, { textAnchor: 'middle' })}</g>)}
    {r(208, 62, 158, 176, 10, N)}{t(222, 84, 'Request a visit', 10, '#fff', 800)}{['Name', 'Email', 'Site address'].map((n, i) => <g key={n}>{t(222, 102 + i * 32, n, 6.6, '#c4b5fd', 600)}{r(222, 106 + i * 32, 130, 16, 5, '#ffffff22')}</g>)}{r(222, 204, 130, 20, 10, F)}{t(287, 216.6, 'Send request', 7.6, '#fff', 700, { textAnchor: 'middle' })}
  </Win>,
  'web-edu': <Win url="learnway.academy">
    {nav('learnway')}{r(10, 52, 226, 128, 9, N)}<path d="M62 148c24-52 40-52 60-10s36 30 64-46" fill="none" stroke="#f0abfc" strokeWidth="4" strokeLinecap="round" className="a-draw" pathLength="1" />{ln('M36 158h176M36 158V70', '#7c5fc0', 1.6)}{t(44, 80, 'Lesson 4: curves', 9, '#fff', 700)}<Play x={122} y={116} q={17} />
    {t(12, 200, 'Mathematics, term two', 11, '#17161A', 800)}{r(12, 210, 222, 7, 4, '#e6dcfb')}<rect x="12" y="210" width="142" height="7" rx="4" fill={V} className="a-wide" />{t(12, 232, '64% complete', 8, '#5d5870', 600)}
    {['Functions', 'Graphs', 'Limits', 'Curves', 'Practice quiz'].map((n, i) => <g key={n}>{r(246, 52 + i * 37, 124, 31, 7, i === 3 ? '#e3d4ff' : '#f8f5ff')}{c(261, 67.5 + i * 37, 7, i < 3 ? V : i === 3 ? F : '#dcd1f0')}{i < 3 && ln(`M258 ${67.5 + i * 37}l2.4 2.4 4-5`, '#fff', 1.6)}{t(275, 71 + i * 37, n, 8.6)}</g>)}
  </Win>,
  'web-estate': <Win url="keystone-homes.com">
    {nav('Keystone')}{r(10, 52, 214, 132, 9, P)}<path d="M10 160c50-22 130-20 214-8v23a9 9 0 0 1-9 9H19a9 9 0 0 1-9-9Z" fill="#a78bfa" /><G x={68} y={72}><House /></G>{c(196, 78, 11, '#fff')}{t(12, 203, '14 Alder Lane', 12, '#17161A', 800)}{t(222, 203, '$420,000', 12, '#7c3aed', 800, { textAnchor: 'end' })}{['4 beds', '3 baths', '2,100 sq ft'].map((n, i) => <g key={n}>{r(12 + i * 62, 212, 56, 18, 9, '#f3edff')}{t(40 + i * 62, 223.6, n, 7, '#5b21b6', 700, { textAnchor: 'middle' })}</g>)}
    {r(234, 52, 136, 186, 9, '#efe8fd')}<svg x="234" y="52" width="136" height="186" viewBox="234 52 136 186">{ln('M224 112l156-34M278 40l34 210M224 178l156 30M342 40l-24 210', '#fff', 7)}</svg>{[[272, 92], [322, 130], [292, 192]].map(([x, y], i) => <g key={x} className="a-pop" style={{ '--d': i }}><path d={`M${x} ${y + 17}c-16-15-12-31 0-31s16 16 0 31Z`} fill={i === 1 ? F : V} />{c(x, y - 1, 4, '#fff')}</g>)}
  </Win>,
  'dash-admin': <Win url="admin.your-app.test">
    <path d="M0 22h76v228H12A12 12 0 0 1 0 238Z" fill={N} />{r(12, 34, 20, 20, 6, F)}{t(38, 48, 'Admin', 9, '#fff', 800)}{['Overview', 'Orders', 'Users', 'Roles', 'API keys'].map((n, i) => <g key={n}>{i === 0 && r(8, 64, 60, 18, 6, '#ffffff22')}{c(18, 73 + i * 24, 3, i ? '#7c5fc0' : '#f0abfc')}{t(26, 76 + i * 24, n, 7.4, i ? '#b7a6e0' : '#fff', 600)}</g>)}
    {[['Orders', '1,284'], ['Users', '362'], ['Uptime', '99.9%']].map(([n, v], i) => <g key={n}>{r(88 + i * 95, 34, 88, 42, 8, '#f3edff')}{t(98 + i * 95, 49, n, 7.4, '#5d5870', 600)}{t(98 + i * 95, 67, v, 14, '#17161A', 800)}</g>)}
    {r(88, 86, 278, 88, 8, '#faf7ff')}{[104, 124, 144].map(y => ln(`M98 ${y}h258`, '#e6dcfb', 1, { key: y }))}<path d="M98 152c30-6 40-34 66-28s36 20 62 4 40-34 66-20 40-4 64-14v72H98Z" fill="url(#g-a)" /><path d="M98 152c30-6 40-34 66-28s36 20 62 4 40-34 66-20 40-4 64-14" fill="none" stroke="#7c3aed" strokeWidth="2.6" className="a-draw" pathLength="1" />
    {[0, 1, 2].map(i => <g key={i}>{c(98, 192 + i * 19, 5, ['#7c3aed', '#c026d3', '#a78bfa'][i])}{r(110, 189 + i * 19, 74 - i * 9, 5)}{r(214, 189 + i * 19, 52, 5)}{r(318, 186 + i * 19, 42, 11, 6, i === 1 ? '#fbe6ff' : '#e3d4ff')}</g>)}
  </Win>,
  'term-api': <g>{r(0, 0, 380, 250, 12, '#0d0b1e', { stroke: '#4c2a94' })}<path d="M0 26h380" stroke="#2f2057" />{c(15, 13, 3.4, '#c026d3')}{c(27, 13, 3.4, '#a855f7')}{c(39, 13, 3.4, '#7c3aed')}{t(190, 17, 'orders.routes.js', 8, '#a78bfa', 600, { textAnchor: 'middle' })}
    {[['#c084fc', 'router', '#fff', ".get('/orders', auth, async (req, res) => {"], ['#f0abfc', '  const', '#fff', ' orders = await Order.find({ user: req.user.id })'], ['#f0abfc', '  return', '#fff', ' res.json({ data: orders })'], ['#fff', '})', '', '']].map((l, i) => <text key={i} x="16" y={50 + i * 17} fontSize="9.4" style={{ ...M, whiteSpace: 'pre', '--d': i }} className="a-type"><tspan fill={l[0]}>{l[1]}</tspan><tspan fill={l[2]}>{l[3]}</tspan></text>)}
    {r(12, 122, 356, 116, 8, '#1a1338')}{r(24, 134, 30, 15, 5, V)}{t(39, 144.5, 'GET', 8, '#fff', 800, { textAnchor: 'middle' })}{t(62, 145, '/v1/orders', 9.4, '#e9d5ff', 600, { style: M })}{r(310, 134, 46, 15, 5, F)}{t(333, 144.5, '200 OK', 8, '#fff', 800, { textAnchor: 'middle' })}
    {['{ "data": [', '    { "id": 1042, "status": "paid", "total": 86 },', '    { "id": 1041, "status": "shipped", "total": 48 }', '] }'].map((s, i) => <text key={i} x="24" y={170 + i * 16} fontSize="9.2" fill={i % 3 ? '#c4b5fd' : '#fff'} style={{ ...M, whiteSpace: 'pre', '--d': i + 4 }} className="a-type">{s}</text>)}</g>,
  'vid-promo': <g>{r(0, 0, 380, 250, 12, '#0d0b1e', { stroke: '#4c2a94' })}{r(10, 10, 250, 140, 8, V)}<g>{c(196, 58, 24, '#f0abfc')}<path d="M10 150V120l52-40 40 34 38-28 60 46 60-22v40Z" fill="#2e1065" /><path d="M10 150V134l64-24 60 26 66-16 60 14v16Z" fill="#0d0b1e" /></g>{t(24, 38, 'See it from', 14, '#fff', 800)}{t(24, 54, 'up here.', 14, '#fff', 800)}<Play x={135} y={96} q={18} />
    {r(270, 10, 100, 140, 8, '#1a1338')}{['Scale', 'Position', 'Opacity', 'Speed'].map((n, i) => <g key={n}>{t(280, 30 + i * 30, n, 7.4, '#a78bfa', 600)}{r(280, 36 + i * 30, 80, 4, 2, '#3b2773')}{r(280, 36 + i * 30, 30 + i * 13, 4, 2, F)}{c(310 + i * 13, 38 + i * 30, 4, '#fff')}</g>)}
    {r(10, 160, 360, 80, 8, '#1a1338')}{[[0, [[22, 92, V], [118, 70, F], [192, 120, V]]], [1, [[60, 80, '#5b21b6'], [176, 60, '#c084fc']]], [2, [[22, 290, '#3b2773']]]].map(([j, cl]) => cl.map(([x, w, f]) => r(x, 174 + j * 21, w, 16, 4, f, { key: x + '' + j })))}{ln('M30 224q3-9 6 0t6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0 6 0', '#a78bfa', 1.2)}<g className="a-head"><path d="M34 162h10v7l-5 5-5-5Z" fill="#f0abfc" /><path d="M39 170v68" stroke="#f0abfc" strokeWidth="1.6" /></g></g>,
  'vid-explainer': <g>{r(0, 0, 380, 250, 12, '#fff')}{t(16, 26, 'Storyboard', 12, '#17161A', 800)}{t(364, 26, '90 sec', 9, '#7c3aed', 700, { textAnchor: 'end' })}
    {[0, 1, 2, 3, 4, 5].map(i => { const x = 16 + (i % 3) * 118, y = 38 + Math.floor(i / 3) * 104; return <g key={i} className="a-pop" style={{ '--d': i }}>{r(x, y, 110, 68, 7, [P, V, N, F, P, V][i])}
      {i === 0 && <g>{[0, 1, 2, 3].map(k => r(x + 24 + (k % 2) * 34, y + 14 + (k > 1 ? 22 : 0), 28, 17, 3, k === 2 ? '#c026d3' : '#7c3aed', { key: k, transform: `rotate(${k * 9 - 12} ${x + 55} ${y + 34})` }))}</g>}
      {i === 1 && <g>{c(x + 55, y + 34, 18, '#fff')}{t(x + 55, y + 42, '?', 22, '#7c3aed', 800, { textAnchor: 'middle' })}</g>}
      {i === 2 && <g>{r(x + 32, y + 12, 46, 44, 5, '#fff')}{[0, 1, 2].map(k => <g key={k}>{c(x + 41, y + 23 + k * 11, 3, '#a855f7')}{r(x + 48, y + 21.5 + k * 11, 22, 3)}</g>)}</g>}
      {i === 3 && ln(`M${x + 20} ${y + 48}l20-16 18 10 30-26m-12 0h12v12`, '#fff', 4)}
      {i === 4 && <g>{[0, 1, 2].map(k => <g key={k}>{c(x + 31 + k * 24, y + 27, 8, k === 1 ? F : V)}<path d={`M${x + 19 + k * 24} ${y + 56}a12 14 0 0 1 24 0Z`} fill={k === 1 ? '#c026d3' : '#7c3aed'} /></g>)}</g>}
      {i === 5 && <Play x={x + 55} y={y + 34} q={17} />}
      {t(x, y + 80, ['Messy work', 'The question', 'One list', 'Progress', 'The team', 'Call to action'][i], 8)}{r(x, y + 85, 84 - i * 6, 3)}</g> })}</g>,
  'vid-reels': <g>{[[0, 14, P], [128, 0, V], [256, 14, N]].map(([x, y, f], i) => <g key={x} className="a-pop" style={{ '--d': i }}>{r(x, y, 118, 224, 14, f)}
    {i === 0 && <g><G x={x + 27} y={y + 62} s={1.4}><Bag /></G>{t(x + 14, y + 30, 'New in: totes', 11, '#17161A', 800)}</g>}
    {i === 1 && <g><G x={x + 24} y={y + 50} s={1.45}><Shirt f="#fff" /></G>{t(x + 14, y + 30, 'Five ways', 13, '#fff', 800)}<Play x={x + 59} y={y + 150} q={19} /></g>}
    {i === 2 && <g>{t(x + 14, y + 30, 'Sale ends', 13, '#fff', 800)}{t(x + 14, y + 46, 'Sunday', 13, '#f0abfc', 800)}<G x={x + 20} y={y + 86} s={1.5}><Shoe f={F} /></G></g>}
    {[0, 1, 2].map(k => c(x + 102, y + 150 + k * 18, 6, i ? '#ffffff55' : '#a855f7', { key: k }))}{r(x + 14, y + 208, 90, 3, 2, i ? '#ffffff44' : '#cfc3e8')}{r(x + 14, y + 208, 30 + i * 20, 3, 2, i ? '#f0abfc' : '#7c3aed')}</g>)}</g>,
  'app-health': <Ph>{t(15, 36, 'Today', 13, '#17161A', 800)}{c(103, 31, 7, F)}{c(62, 88, 34, 'none', { stroke: '#ece3fd', strokeWidth: 9 })}<circle cx="62" cy="88" r="34" fill="none" stroke="#7c3aed" strokeWidth="9" strokeLinecap="round" pathLength="1" strokeDasharray=".74 1" transform="rotate(-90 62 88)" />{c(62, 88, 22, 'none', { stroke: '#f6e4fb', strokeWidth: 7 })}<circle cx="62" cy="88" r="22" fill="none" stroke="#c026d3" strokeWidth="7" strokeLinecap="round" pathLength="1" strokeDasharray=".55 1" transform="rotate(-90 62 88)" />{t(62, 92, '74%', 11, '#17161A', 800, { textAnchor: 'middle' })}
    {[['Steps', '8,240'], ['Sleep', '7h 20m']].map(([n, v], i) => <g key={n}>{r(13 + i * 51, 134, 47, 36, 8, '#f3edff')}{t(19 + i * 51, 147, n, 6.6, '#5d5870', 600)}{t(19 + i * 51, 161, v, 9.4, '#17161A', 800)}</g>)}
    {r(13, 176, 98, 48, 8, V)}{[18, 26, 14, 30, 22, 34, 25].map((h, i) => <rect key={i} x={20 + i * 13} y={218 - h} width="7" height={h} rx="3" fill={i === 5 ? '#f0abfc' : '#ffffff88'} className="a-grow" style={{ '--d': i }} />)}{r(44, 236, 36, 3, 2, '#17161A')}</Ph>,
  'app-food': <Ph>{t(15, 36, 'Near you', 13, '#17161A', 800)}{r(13, 44, 98, 16, 8, '#f3edff')}{t(24, 54.6, 'Search noodles', 7, '#5d5870', 600)}{r(13, 68, 98, 84, 11, V)}<G x={62} y={106} s={.84}><Bowl /></G>{t(14, 166, 'Spring bowl', 9.6, '#17161A', 800)}{t(110, 166, '$11', 9.6, '#7c3aed', 800, { textAnchor: 'end' })}{[0, 1].map(i => <g key={i}><G x={25} y={185 + i * 24} s={.26}><Bowl /></G>{r(40, 180 + i * 24, 44, 4, 2, '#cfc3e8')}{r(40, 188 + i * 24, 28, 3)}{r(92, 179 + i * 24, 18, 12, 6, F)}</g>)}{r(44, 236, 36, 3, 2, '#17161A')}</Ph>,
  'app-track': <Ph>{r(5, 24, 114, 134, 0, '#efe8fd')}<svg x="5" y="24" width="114" height="134" viewBox="5 24 114 134">{ln('M0 61l124-20M40 14l18 154M0 119l124 16M97 14l-11 154', '#fff', 7)}</svg><path d="M28 138c6-40 30-26 34-54s22-18 34-32" fill="none" stroke="#c026d3" strokeWidth="4" strokeLinecap="round" className="a-draw" pathLength="1" />{c(28, 138, 7, V)}{c(96, 52, 8, F)}{c(96, 52, 3, '#fff')}{t(15, 178, 'Arriving in 12 min', 9.6, '#17161A', 800)}{[0, 1, 2, 3].map(i => r(15 + i * 24, 188, 21, 5, 3, i < 3 ? '#7c3aed' : '#e6dcfb', { key: i }))}{r(15, 204, 94, 22, 11, V)}{t(62, 218, 'Contact courier', 8, '#fff', 700, { textAnchor: 'middle' })}{r(44, 236, 36, 3, 2, '#17161A')}</Ph>,
  'app-shop': <Ph>{r(5, 24, 114, 118, 0, P)}<G x={24} y={44} s={1.65}><Bag /></G>{t(14, 160, 'Day tote', 12, '#17161A', 800)}{t(110, 160, '$36', 12, '#7c3aed', 800, { textAnchor: 'end' })}{['S', 'M', 'L'].map((n, i) => <g key={n}>{r(14 + i * 24, 169, 20, 18, 6, i === 1 ? '#17161A' : '#f3edff')}{t(24 + i * 24, 181, n, 8, i === 1 ? '#fff' : '#17161A', 700, { textAnchor: 'middle' })}</g>)}{r(14, 198, 96, 24, 12, F)}{t(62, 213, 'Add to cart', 8.6, '#fff', 700, { textAnchor: 'middle' })}{r(44, 236, 36, 3, 2, '#17161A')}</Ph>,
  'app-grid': <Ph>{t(15, 36, 'Wishlist', 13, '#17161A', 800)}{[Shirt, Shoe, Bag, Shirt, Shoe, Bag].map((O, i) => { const x = 13 + (i % 2) * 51, y = 46 + Math.floor(i / 2) * 60; return <g key={i}>{r(x, y, 47, 40, 8, i % 3 ? '#f3edff' : '#e3d4ff')}<G x={x + 9} y={y + 6} s={.62}><O /></G>{r(x, y + 45, 30, 4, 2, '#cfc3e8')}</g> })}{r(44, 236, 36, 3, 2, '#17161A')}</Ph>,
  'app-travel': <Ph>{r(5, 24, 114, 104, 0, V)}{c(86, 56, 15, '#f0abfc')}<path d="M5 128V96l28-26 26 28 20-18 40 34v14Z" fill="#2e1065" /><path d="M5 128v-12q30-14 58 0t56-4v16Z" fill="#c084fc" /><path d="M20 48l22 6-8 5-3 7-3-6Z" fill="#fff" className="a-bob" />{t(14, 146, 'Four days in Hunza', 9.4, '#17161A', 800)}{[['Out', '12 Apr'], ['Back', '16 Apr']].map(([n, v], i) => <g key={n}>{r(13 + i * 51, 154, 47, 32, 8, '#f3edff')}{t(19 + i * 51, 166, n, 6.6, '#5d5870', 600)}{t(19 + i * 51, 179, v, 9, '#17161A', 800)}</g>)}{r(13, 198, 98, 24, 12, F)}{t(62, 213, 'Book trip', 8.6, '#fff', 700, { textAnchor: 'middle' })}{r(44, 236, 36, 3, 2, '#17161A')}</Ph>,
}
const size = k => (k.startsWith('app') ? [124, 252] : [380, 250])

/* one window on its own */
export function Part({ kind, className = '' }) {
  const [w, h] = size(kind)
  return <svg viewBox={`0 0 ${w} ${h}`} className={className} aria-hidden="true">{parts[kind]}</svg>
}

const pair = { 'app-health': 'app-health2', 'app-food': 'app-track', 'app-shop': 'app-grid', 'app-travel': 'app-track' }
const dark = { 'term-api': 1, 'vid-promo': 1, 'vid-reels': 0, 'web-saas': 1, 'app-shop': 1, 'web-estate': 1, 'dash-admin': 0 }

/* a full picture for cards and page headers */
export default function Art({ kind, label, className = '' }) {
  const app = kind.startsWith('app')
  const night = dark[kind]
  return (
    <svg viewBox="0 0 480 320" preserveAspectRatio="xMidYMid slice" className={`art ${className}`} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <rect width="480" height="320" fill={night ? N : V} />
      <circle cx="410" cy="30" r="150" fill="#c026d3" opacity={night ? .28 : .3} />
      <circle cx="60" cy="300" r="160" fill="#a78bfa" opacity=".22" />
      <path d="M-10 250C130 300 300 270 490 120" fill="none" stroke="#e9d5ff" strokeWidth="1.4" opacity=".6" />
      <path d="M-10 270C140 312 320 270 490 150v14C330 284 140 322-10 270Z" fill="url(#g-blade)" opacity=".7" />
      {app ? (
        <>
          <G x={112} y={40} a={-7} s={1.02}>{kind === 'app-health' ? <Ph dark>{t(15, 36, 'Run', 13, '#fff', 800)}{ln('M18 128c18-60 34 10 48-34s26-10 40-46', '#f0abfc', 4)}{c(18, 128, 5, '#a855f7')}{c(106, 48, 5, '#fff')}{t(15, 162, '5.2 km', 19, '#fff', 800)}{t(15, 177, '28 min 14 sec', 8, '#c4b5fd', 600)}{r(15, 196, 94, 24, 12, F)}{t(62, 211, 'Save workout', 8.4, '#fff', 700, { textAnchor: 'middle' })}</Ph> : parts[pair[kind]]}</G>
          <G x={248} y={18} a={5} s={1.12}>{parts[kind]}</G>
        </>
      ) : <G x={50} y={36}>{parts[kind]}</G>}
    </svg>
  )
}
