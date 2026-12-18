import { useRef, useState } from 'react'

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))
const assets = {
  cooktop: `${import.meta.env.BASE_URL}assets/cooktop-surface.svg`,
  pan: `${import.meta.env.BASE_URL}assets/pan.svg`,
  vegetables: `${import.meta.env.BASE_URL}assets/vegetables.svg`,
}

function App() {
  const [position, setPosition] = useState({ x: 50, y: 50 })
  const [heat, setHeat] = useState(72)
  const [isOn, setIsOn] = useState(true)
  const [hasVegetables, setHasVegetables] = useState(false)
  const dragStart = useRef(null)
  const controlSurface = useRef(null)

  function startDragging(event) {
    if (!controlSurface.current) return

    event.preventDefault()
    event.currentTarget.setPointerCapture(event.pointerId)
    dragStart.current = {
      pointerX: event.clientX,
      pointerY: event.clientY,
      x: position.x,
      y: position.y,
    }
  }

  function movePan(event) {
    if (!dragStart.current || !controlSurface.current) return

    const bounds = controlSurface.current.getBoundingClientRect()
    setPosition({
      x: clamp(
        dragStart.current.x + ((event.clientX - dragStart.current.pointerX) / bounds.width) * 100,
        15,
        85,
      ),
      y: clamp(
        dragStart.current.y + ((event.clientY - dragStart.current.pointerY) / bounds.height) * 100,
        18,
        82,
      ),
    })
  }

  function stopDragging() {
    dragStart.current = null
  }

  function nudgePan(event) {
    const directions = {
      ArrowUp: [0, -2],
      ArrowDown: [0, 2],
      ArrowLeft: [-2, 0],
      ArrowRight: [2, 0],
    }
    const direction = directions[event.key]
    if (!direction) return

    event.preventDefault()
    setPosition((current) => ({
      x: clamp(current.x + direction[0], 15, 85),
      y: clamp(current.y + direction[1], 18, 82),
    }))
  }

  const positionStyle = { left: `${position.x}%`, top: `${position.y}%` }

  return (
    <main className="app-shell">
      <header className="topbar">
        <a className="wordmark" href="#" aria-label="Heat Pixel home">
          <span className="brand-mark" aria-hidden="true">
            <i />
            <i />
            <i />
            <i />
          </span>
          <span>HEAT<span className="wordmark-light">PIXEL</span></span>
        </a>
        <div className="topbar-center">
          <span className="live-dot" />
          ADAPTIVE RADIANT COOKTOP
        </div>
        <div className="version-pill"><span>PROTOTYPE</span><span>01</span></div>
      </header>

      <section className="demo-layout" aria-label="Adaptive cooktop heat simulation">
        <div className="preview-column">
          <article className="preview-card">
            <header className="panel-heading">
              <span className="panel-index">01</span>
              <span className="panel-title">HEAT SIGNATURE</span>
              <span className="panel-live"><i /> LIVE</span>
            </header>
            <div className={`cooktop preview-surface ${!isOn ? 'is-off' : ''}`}>
              <img src={assets.cooktop} alt="" draggable="false" />
              <div
                className="heat-spot"
                style={{
                  ...positionStyle,
                  '--heat-opacity': 0.6 + heat / 250,
                }}
                aria-label="Heat follows the pan"
              />
              <span className="surface-label">INDUCTION FIELD <b>Ø 220 mm</b></span>
            </div>
            <footer className="panel-caption">
              <span>ENERGY FOLLOWS THE BASE</span>
              <span className="caption-coordinate">{Math.round(position.x)}° / {Math.round(position.y)}°</span>
            </footer>
          </article>

          <article className="preview-card">
            <header className="panel-heading">
              <span className="panel-index">02</span>
              <span className="panel-title">VESSEL RESPONSE</span>
              <span className="response-indicator">TRACKING</span>
            </header>
            <div className={`cooktop preview-surface ${!isOn ? 'is-off' : ''}`}>
              <img src={assets.cooktop} alt="" draggable="false" />
              <img
                className="pan-image preview-pan"
                src={assets.pan}
                alt="Overhead view of a pan"
                draggable="false"
                style={positionStyle}
              />
              <span className="surface-label">PAN BASE <b>Ø 220 mm</b></span>
            </div>
            <footer className="panel-caption">
              <span>REAL-TIME POSITION MAPPING</span>
              <span className="caption-coordinate">{Math.round(position.x)}° / {Math.round(position.y)}°</span>
            </footer>
          </article>
        </div>

        <article className="control-card">
          <header className="control-heading">
            <div>
              <p className="eyebrow">INTERACTIVE CANVAS <span>·</span> 03</p>
              <h1>Move heat<br />with intention.</h1>
            </div>
            <div className={`power-indicator ${isOn ? 'is-active' : ''}`} aria-label={isOn ? 'Heating on' : 'Heating off'}>
              <span />
              {isOn ? 'HEATING' : 'PAUSED'}
            </div>
          </header>

          <div
            className={`control-surface cooktop ${!isOn ? 'is-off' : ''}`}
            ref={controlSurface}
            aria-label="Cooktop. Drag the pan to move the heat source."
          >
            <img src={assets.cooktop} alt="" draggable="false" />
            <div className="surface-grid" aria-hidden="true" />
            <div
              className={`drag-pan ${hasVegetables ? 'has-vegetables' : ''} ${isOn ? 'is-heating' : ''}`}
              style={positionStyle}
              onPointerDown={startDragging}
              onPointerMove={movePan}
              onPointerUp={stopDragging}
              onPointerCancel={stopDragging}
              onKeyDown={nudgePan}
              role="slider"
              aria-label="Pan position"
              aria-valuetext={`Horizontal ${Math.round(position.x)} percent, vertical ${Math.round(position.y)} percent`}
              aria-valuemin={15}
              aria-valuemax={85}
              aria-valuenow={Math.round(position.x)}
              tabIndex={0}
            >
              <img className="pan-image" src={assets.pan} alt="" draggable="false" />
              {hasVegetables && (
                <img
                  className={`vegetables ${isOn ? 'is-cooking' : ''}`}
                  src={assets.vegetables}
                  alt=""
                  draggable="false"
                />
              )}
              {hasVegetables && (
                <span className="steam" aria-hidden="true">
                  <i />
                  <i />
                  <i />
                </span>
              )}
            </div>
            <span className="surface-label">DRAG TO REPOSITION <b>↗</b></span>
            <span className="canvas-coordinate" style={positionStyle}>
              X {Math.round(position.x).toString().padStart(2, '0')} <i /> Y {Math.round(position.y).toString().padStart(2, '0')}
            </span>
          </div>

          <div className="control-panel">
            <button
              className={`power-button ${isOn ? 'is-on' : ''}`}
              type="button"
              onClick={() => setIsOn((current) => !current)}
              aria-pressed={isOn}
            >
              <span className="power-symbol" aria-hidden="true">⏻</span>
              <span>{isOn ? 'POWER ON' : 'POWER OFF'}</span>
            </button>
            <button
              className={`power-button ingredient-button ${hasVegetables ? 'is-filled' : ''}`}
              type="button"
              onClick={() => setHasVegetables((current) => !current)}
              aria-pressed={hasVegetables}
            >
              <span className="ingredient-symbol" aria-hidden="true">{hasVegetables ? '−' : '+'}</span>
              <span>{hasVegetables ? 'REMOVE VEG' : 'ADD VEG'}</span>
            </button>
            <label className="heat-control">
              <span className="heat-label"><span>HEAT INTENSITY</span><b>{heat}<small>%</small></b></span>
              <input
                type="range"
                min="0"
                max="100"
                value={heat}
                onChange={(event) => setHeat(Number(event.target.value))}
                style={{ '--range-progress': `${heat}%` }}
                aria-label="Heat intensity"
              />
              <span className="range-labels"><span>LOW</span><span>MAX</span></span>
            </label>
          </div>
          <p className="interaction-hint"><span className="hint-icon">↔</span> DRAG PAN TO SEE HEAT ADAPT IN REAL TIME</p>
        </article>
      </section>

      <footer className="app-footer">
        <span>AN EXPERIMENT IN RESPONSIVE COOKING</span>
        <span className="footer-center"><i /> FIELD SIMULATION ACTIVE</span>
        <span>BUILT FOR BETTER HEAT <b>↗</b></span>
      </footer>
    </main>
  )
}

export default App
