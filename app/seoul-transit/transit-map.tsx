'use client';

import { useState, type MouseEvent, type KeyboardEvent } from 'react';
import { cells, type Cell } from './cells';
import styles from './transit-map.module.css';

const WIDTH = 740;
const HEIGHT = 600;
const INITIAL: [number, number] = [355.9, 272.1];
const bands = ['Under 15', '15–24', '25–34', '35–44', '45–59', '60+'];

function nearest(x: number, y: number): Cell | null {
  let best: Cell | null = null;
  let distance = Infinity;
  for (const cell of cells) {
    const d = (cell[0] - x) ** 2 + (cell[1] - y) ** 2;
    if (d < distance) {
      best = cell;
      distance = d;
    }
  }
  return distance <= 57 ? best : null;
}

export default function TransitMap() {
  const [selected, setSelected] = useState<Cell | null>(null);
  const [outside, setOutside] = useState(false);

  function choose(x: number, y: number) {
    const point = nearest(x, y);
    setSelected(point);
    setOutside(!point);
  }

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    if (event.detail === 0) {
      choose(...INITIAL);
      return;
    }
    const bounds = event.currentTarget.getBoundingClientRect();
    if (!bounds.width || !bounds.height) return;
    choose(
      (event.clientX - bounds.left) * WIDTH / bounds.width,
      (event.clientY - bounds.top) * HEIGHT / bounds.height
    );
  }

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>) {
    const offsets: Record<string, [number, number]> = {
      ArrowLeft: [-12.6, 0], ArrowRight: [12.6, 0],
      ArrowUp: [0, -12.6], ArrowDown: [0, 12.6],
    };
    const offset = offsets[event.key];
    if (!offset) return;
    event.preventDefault();
    const position = selected ?? INITIAL;
    const next = nearest(position[0] + offset[0], position[1] + offset[1]);
    if (next) { setSelected(next); setOutside(false); }
  }

  return (
    <section className={styles.mapSection} aria-label="Travel times in minutes">
      <h2 className={styles.heading}>Minutes from 사직단</h2>
      <div className={styles.legend}>
        {bands.map((band, i) => (
          <span className={styles.key} key={band}>
            <span className={styles.swatch} data-band={i} aria-hidden="true" />{band}
          </span>
        ))}
        <span className={styles.key}><span className={styles.line3} aria-hidden="true" />Line 3</span>
        <span className={styles.key}><span className={styles.line5} aria-hidden="true" />Line 5</span>
      </div>
      <button
        type="button"
        className={styles.mapButton}
        aria-label="Interactive Seoul travel time map. Tap a location or use arrow keys to select an area."
        onClick={handleClick}
        onKeyDown={handleKeyDown}
      >
        <img className={styles.mapImage} src="/seoul-transit-heatmap.svg" width={WIDTH} height={HEIGHT}
          alt="Color-coded subway and walking times from Sajikdan, with Line 3 and Line 5 highlighted"
          draggable={false} />
        {selected && <span className={styles.marker} aria-hidden="true" style={{
          left: (selected[0] / WIDTH * 100) + '%',
          top: (selected[1] / HEIGHT * 100) + '%',
        }} />}
      </button>
      <p className={styles.detail} aria-live="polite">
        {selected
          ? '~' + selected[2] + ' min · ' + (selected[3] === 'walk' ? 'Walk directly from 사직단' : 'via ' + selected[3] + ' station')
          : outside ? 'Choose a colored area within Seoul.' : 'Tap a colored area for an estimated travel time and destination station.'}
      </p>
    </section>
  );
}
