'use client'
import { useState } from 'react'
import {
  Github,
  FileCode,
  Files,
  Scissors,
  Braces,
  Database,
  Search,
  MessageSquare,
  Minus,
  Plus,
  ArrowRight,
} from 'lucide-react'
const pipeline = [
  [
    Github,
    'Connect',
    'Authorize GitHub access through OAuth2 and select a repository.',
  ],
  [
    FileCode,
    'Ingest',
    'Fetch the selected repository’s source through the GitHub API.',
  ],
  [
    Files,
    'Index',
    'Compare the GitHub file SHA to the stored hash. Skip unchanged files and index changed source with its path and line range.',
  ],
  [
    Scissors,
    'Chunk',
    'Split source into smaller passages that can be retrieved independently.',
  ],
  [
    Braces,
    'Embed',
    'Convert each passage into a vector that represents its meaning.',
  ],
  [
    Database,
    'Store',
    'Persist embeddings in PostgreSQL using the pgvector extension.',
  ],
  [
    Search,
    'Retrieve',
    'Find indexed passages relevant to the developer’s question.',
  ],
  [
    MessageSquare,
    'Respond',
    'Stream a grounded response with file and line citations using server-sent events.',
  ],
] as const
const points = [
  [10, 21],
  [34, 10],
  [62, 10],
  [89, 21],
  [89, 79],
  [62, 90],
  [34, 90],
  [10, 79],
]
export function Pipeline() {
  const [step, set] = useState(0)
  const trace = [
    'GitHub / sample-shop',
    'src / OrderService.java',
    'OrderService.java · L18–42',
    'L28–36 · total()',
    'Embedding · [0.12, −0.36, …]',
    'pgvector · file + lines',
    'Context · OrderService.java:28–36',
    'The total includes tax. [L28–36]',
  ]
  return (
    <div className="diagram pipe">
      <small>DevPilot　 /　 Illustrative trace　 ·　 0{step + 1}/08</small>
      <div className="trace">
        <svg viewBox="0 0 500 290" aria-hidden preserveAspectRatio="none">
          {points.slice(1).map(([x, y], i) => (
            <path
              key={i}
              className={i <= step ? 'flow' : ''}
              d={
                'M' +
                points[i][0] * 5 +
                ' ' +
                points[i][1] * 2.9 +
                ' L' +
                x * 5 +
                ' ' +
                y * 2.9
              }
            />
          ))}
        </svg>
        {pipeline.map(([Icon, name], i) => (
          <button
            key={name}
            aria-pressed={step === i}
            onClick={() => set(i)}
            style={{ left: points[i][0] + '%', top: points[i][1] + '%' }}
          >
            <Icon size={18} />
            {name}
          </button>
        ))}
        <div className="sample" key={step}>
          {step >= 4 && step < 7 ? (
            <svg viewBox="0 0 260 68" aria-hidden>
              {Array.from({ length: 42 }, (_, i) => (
                <circle
                  key={i}
                  cx={9 + ((i * 49) % 239)}
                  cy={7 + ((i * 31) % 54)}
                  r={1.6}
                  opacity=".42"
                />
              ))}
              {[16, 29, 42].map((r) => (
                <circle
                  key={r}
                  cx="157"
                  cy="35"
                  r={r}
                  fill="none"
                  stroke="currentColor"
                  opacity=".38"
                />
              ))}
              {[
                [145, 29],
                [174, 31],
                [149, 48],
              ].map(([x, y]) => (
                <g key={x}>
                  <path d={'M157 35 L' + x + ' ' + y} className="flow" />
                  <circle cx={x} cy={y} r="4" />
                </g>
              ))}
            </svg>
          ) : (
            <pre>
              {step === 7
                ? 'Where is tax added?'
                : 'double total() {\n  return subtotal + tax;\n}'}
            </pre>
          )}
          <code>{trace[step]}</code>
        </div>
      </div>
      <div className="readout" aria-live="polite">
        <strong>{pipeline[step][1]}</strong>
        <p>
          {step === 6
            ? 'Embed the question and find nearby code vectors. The closest passages and their source locations form the context.'
            : pipeline[step][2]}
        </p>
      </div>
      <div className="between">
        <small>Simulated · local</small>
        <button onClick={() => set((step + 1) % 8)}>
          {step === 7 ? 'Restart' : 'Next stage'} <ArrowRight size={16} />
        </button>
      </div>
    </div>
  )
}
const roles = [
  ['Admin', [0, 4], 'Set regulations and generate curriculum reports.'],
  [
    'HOD',
    [0, 1, 2],
    'Organize department courses, assign coordinators and review syllabi.',
  ],
  [
    'Coordinator',
    [1, 2, 3],
    'Revise a syllabus, define course outcomes and map them to program outcomes.',
  ],
  ['Faculty', [1, 4], 'Consult finalized course syllabi and curriculum books.'],
] as const
const units = [
  [
    'Curriculum',
    'Regulations and semester plans organize courses by department.',
    100,
    103,
    40,
  ],
  [
    'Courses',
    'Each course has a syllabus and an assigned coordinator.',
    248,
    60,
    54,
  ],
  [
    'Outcomes',
    'Course outcomes describe what learners should be able to do.',
    400,
    103,
    37,
  ],
  [
    'Mapping',
    'Links connect course outcomes with program outcomes.',
    249,
    165,
    43,
  ],
  [
    'Reports',
    'Curriculum books collect course documentation for review.',
    106,
    206,
    28,
  ],
  [
    'React',
    'The signed-in role determines which dashboard opens.',
    396,
    206,
    26,
  ],
  [
    'JWT / Express',
    'The Express API checks authenticated requests and handles curriculum operations.',
    133,
    302,
    0,
  ],
  [
    'MongoDB',
    'Mongoose connects the application to stored curriculum and syllabus records.',
    369,
    302,
    0,
  ],
] as const
export function Institution() {
  const [role, set] = useState(2),
    [unit, pick] = useState<number>(3),
    [spread, toggle] = useState(true)
  const active = (i: number) => i >= 5 || roles[role][1].some((n) => n === i)
  return (
    <div className="diagram twin">
      <div className="between">
        <small>Institutional digital twin</small>
        <button aria-pressed={spread} onClick={() => toggle(!spread)}>
          {spread ? 'Collapse' : 'Explode'}
        </button>
      </div>
      <div className="role-keys" role="group" aria-label="Example workflows">
        {roles.map(([name, ids], i) => (
          <button
            key={name}
            onClick={() => {
              set(i)
              pick(ids[0])
            }}
            aria-pressed={role === i}
          >
            {name}
          </button>
        ))}
      </div>
      <p aria-live="polite">{roles[role][2]}</p>
      <div className="campus" data-spread={spread}>
        <svg viewBox="0 0 500 350" aria-hidden>
          <defs>
            <pattern
              id="lattice"
              width="40"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M0 10L20 0 40 10 20 20Z"
                fill="none"
                stroke="currentColor"
                opacity=".23"
              />
            </pattern>
          </defs>
          {[86, 48, 0].map((v, i) => (
            <g key={v} className={'deck d' + i}>
              <path
                d={'M24 ' + (128 + v) + 'l226 -109 226 109 -226 109Z'}
                fill="rgb(var(--page))"
                stroke="currentColor"
                opacity=".9"
              />
              <path
                d={'M24 ' + (128 + v) + 'l226 -109 226 109 -226 109Z'}
                fill="url(#lattice)"
              />
            </g>
          ))}
          {units.slice(0, 6).map(([name, , x, y, h], i) => (
            <g
              key={name}
              className={active(i) ? 'live' : 'standby'}
              data-selected={unit === i}
            >
              <path
                className={active(i) ? 'flow' : ''}
                d={'M' + x + ' ' + y + ' L250 134 V254 L133 302'}
              />
              <g transform={'translate(' + x + ' ' + (y - h / 2) + ')'}>
                <path
                  d={'M-31 0L0 15 31 0v' + h + 'l-31 15 -31 -15Z'}
                  fill="rgb(var(--panel))"
                  stroke="currentColor"
                />
                {Array.from({ length: Math.floor(h / 7) }, (_, j) => (
                  <path
                    key={j}
                    d={'M-26 ' + (6 + 7 * j) + 'l26 12 26 -12'}
                    stroke="currentColor"
                    fill="none"
                    opacity=".6"
                  />
                ))}
                <path
                  d="M-31 0L0 -15 31 0 0 15Z"
                  fill="currentColor"
                  opacity=".85"
                />
              </g>
            </g>
          ))}
          <path className="flow" d="M133 302H369" />
        </svg>
        {units.map(([name, , x, y], i) => (
          <button
            key={name}
            data-active={active(i)}
            aria-pressed={unit === i}
            onClick={() => pick(i)}
            style={{ left: x / 5 + '%', top: (i < 6 ? y + 25 : y) / 3.5 + '%' }}
          >
            {name}
          </button>
        ))}
      </div>
      <div className="inspect" aria-live="polite">
        <strong>{units[unit][0]}</strong>
        <p key={unit}>{units[unit][1]}</p>
      </div>
    </div>
  )
}
export function Cart() {
  const [items, setItems] = useState([1, 0]),
    [placed, place] = useState(false)
  const products = [
    { name: 'Notebook', price: 80 },
    { name: 'Pen', price: 15 },
  ]
  const total = items.reduce((sum, n, i) => sum + n * products[i].price, 0)
  return (
    <div className="diagram cart">
      <small>Java Swing · Sample products and prices</small>
      <div className="receipt">
        <div className="between">
          <strong>Sample order</strong>
          <code>01</code>
        </div>
        {products.map(({ name, price }, i) => (
          <div className="between" key={name}>
            <span>
              {name} · ₹{price}
            </span>
            <div>
              {[-1, 1].map((delta) => (
                <div key={delta}>
                  {delta === 1 && <span>{items[i]}</span>}
                  <button
                    disabled={
                      placed || items[i] + delta < 0 || items[i] + delta > 9
                    }
                    aria-label={(delta === 1 ? 'Add ' : 'Remove ') + name}
                    onClick={() =>
                      setItems(items.map((n, j) => (i === j ? n + delta : n)))
                    }
                  >
                    {delta === 1 ? <Plus size={15} /> : <Minus size={15} />}
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))}
        <div className="between">
          <span>Total</span>
          <strong aria-live="polite">₹{total}</strong>
        </div>
      </div>
      <div className="route-line">
        <b>Cart</b> → <b data-on={placed}>JDBC</b> →{' '}
        <b data-on={placed}>MySQL</b>
      </div>
      <p aria-live="polite">
        {placed
          ? 'Order simulated. The desktop application uses JDBC to write order data to MySQL. No transaction was sent.'
          : 'Change the quantity to update cart state, then follow the order to the database.'}
      </p>
      <button
        disabled={!total}
        onClick={() => {
          if (placed) setItems([1, 0])
          place(!placed)
        }}
      >
        {placed ? 'Reset example' : 'Simulate order'} <ArrowRight size={16} />
      </button>
    </div>
  )
}
