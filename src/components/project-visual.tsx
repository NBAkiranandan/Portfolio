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
    'GitHub → repository',
  ],
  [
    FileCode,
    'Ingest',
    'Fetch the selected repository’s source through the GitHub API.',
    'src/OrderService.java',
  ],
  [
    Files,
    'Index',
    'Track files and their paths so a response can point back to the source.',
    'OrderService.java  /  lines 18–42',
  ],
  [
    Scissors,
    'Chunk',
    'Split source into smaller passages that can be retrieved independently.',
    '28–36   /   return subtotal + tax;',
  ],
  [
    Braces,
    'Embed',
    'Convert each passage into a vector that represents its meaning.',
    '[ 0.12, −0.36, 0.91, … ]',
  ],
  [
    Database,
    'Store',
    'Persist embeddings in PostgreSQL using the pgvector extension.',
    'PostgreSQL  /  pgvector',
  ],
  [
    Search,
    'Retrieve',
    'Find indexed passages relevant to the developer’s question.',
    'Where does the order total come from?',
  ],
  [
    MessageSquare,
    'Respond',
    'Stream a grounded response with file and line citations using server-sent events.',
    'OrderService.java  →  lines 28–36',
  ],
] as const
export function Pipeline() {
  const [step, set] = useState(0)
  return (
    <div className="diagram pipe">
      <small>Retrieval path　 /　 0{step + 1} of 08</small>
      <div className="stages">
        {pipeline.map(([Icon, name], i) => (
          <button
            key={name}
            aria-pressed={i === step}
            onClick={() => set(i)}
            data-past={i < step}
          >
            <Icon size={21} />
            <span>{name}</span>
            <sup>0{i + 1}</sup>
          </button>
        ))}
      </div>
      <div aria-live="polite" key={step} className="readout">
        <code>{pipeline[step][3]}</code>
        <p>{pipeline[step][2]}</p>
      </div>
      <div className="between">
        <small>Illustrative source trace</small>
        <button onClick={() => set((step + 1) % 8)}>
          {step === 7 ? 'Restart' : 'Next stage'} <ArrowRight size={16} />
        </button>
      </div>
    </div>
  )
}
const roles = [
  [
    'Admin',
    'Manage regulations and generate curriculum reports for departments.',
  ],
  [
    'HOD',
    'Build the curriculum, assign course coordinators and organize courses by semester.',
  ],
  [
    'Coordinator',
    'Version syllabi, define course outcomes and validate their mapping to program outcomes.',
  ],
  ['Faculty', 'Review course documentation and the mapped outcomes.'],
]
export function Matrix() {
  const [role, set] = useState(2),
    [cell, pick] = useState(7)
  return (
    <div className="diagram matrix">
      <small>Academic workflow　 /　 Sample mapping</small>
      <div className="role-keys">
        {roles.map(([name], i) => (
          <button key={name} onClick={() => set(i)} aria-pressed={role === i}>
            {name}
          </button>
        ))}
      </div>
      <p aria-live="polite">{roles[role][1]}</p>
      <div className="mapping">
        {Array.from({ length: 30 }, (_, n) => {
          const x = n % 6,
            y = Math.floor(n / 6),
            id = (y - 1) * 5 + x - 1
          if (!x || !y)
            return <span key={n}>{x ? 'PO' + x : y ? 'CO' + y : ''}</span>
          return (
            <button
              key={n}
              onClick={() => pick(id)}
              aria-pressed={id === cell}
              data-line={Math.floor(cell / 5) === y - 1 || cell % 5 === x - 1}
              aria-label={'Course outcome ' + y + ', program outcome ' + x}
            >
              {[1, 2, 4, 7, 8, 10, 14, 17, 19].includes(id) ? '◆' : '·'}
            </button>
          )
        })}
      </div>
      <code>
        CO{1 + Math.floor(cell / 5)} → PO{1 + (cell % 5)}　 /　{' '}
        {[1, 2, 4, 7, 8, 10, 14, 17, 19].includes(cell) ? 'Mapped' : 'No link'}{' '}
        in sample
      </code>
    </div>
  )
}
export function Cart() {
  const [qty, set] = useState(1),
    [placed, place] = useState(false)
  return (
    <div className="diagram cart">
      <small>Java Swing　 /　 Local simulation</small>
      <div className="receipt">
        <div className="between">
          <strong>Sample order</strong>
          <code>01</code>
        </div>
        <div className="between">
          <span>Notebook · ₹80</span>
          <div>
            <button
              disabled={placed || qty === 0}
              aria-label="Remove item"
              onClick={() => set(qty - 1)}
            >
              <Minus size={15} />
            </button>
            {qty}
            <button
              disabled={placed || qty === 9}
              aria-label="Add item"
              onClick={() => set(qty + 1)}
            >
              <Plus size={15} />
            </button>
          </div>
        </div>
        <div className="between">
          <span>Total</span>
          <strong>₹{80 * qty}</strong>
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
        disabled={!qty}
        onClick={() => {
          if (placed) set(1)
          place(!placed)
        }}
      >
        {placed ? 'Reset example' : 'Simulate order'} <ArrowRight size={16} />
      </button>
    </div>
  )
}
