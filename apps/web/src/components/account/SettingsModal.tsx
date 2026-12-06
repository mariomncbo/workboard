"use client";

import { useId } from "react";
import { Button } from "@/components/ui/Button";
import { Modal, ModalFooter, ModalHeader } from "@/components/ui/Modal";
import { useZoom } from "@/components/zoom/ZoomProvider";
import { MAX_ZOOM, MIN_ZOOM, ZOOM_STEP, formatZoom, isActualSize, type ZoomTarget } from "@/lib/zoom";
import styles from "./account.module.css";

const ZOOM_ROWS: { target: ZoomTarget; label: string }[] = [
  { target: "home", label: "Tableros en Inicio" },
  { target: "board", label: "Dentro de un tablero" },
];

/** "Configuración": the zoom of the boards in Home and of the content of a board, like on macOS. */
export function SettingsModal({ onClose }: { onClose: () => void }) {
  const titleId = useId();
  const sectionId = useId();
  const { zoom, setZoom } = useZoom();

  return (
    <Modal labelledBy={titleId} onClose={onClose} width={480}>
      <ModalHeader id={titleId} title="Configuración" onClose={onClose} />
      <section className={styles.settingsSection} aria-labelledby={sectionId}>
        <h3 id={sectionId} className={styles.settingsSectionTitle}>
          Zoom
        </h3>
        <div className={styles.settingsGroup}>
          {ZOOM_ROWS.map(({ target, label }) => (
            <ZoomRow
              key={target}
              label={label}
              value={zoom[target]}
              onChange={(value) => setZoom(target, value)}
            />
          ))}
        </div>
        <p className={styles.settingsFootnote}>Se guarda en este navegador.</p>
      </section>
      <ModalFooter>
        <Button variant="primary" onClick={onClose} autoFocus>
          Hecho
        </Button>
      </ModalFooter>
    </Modal>
  );
}

/** A zoom slider from 75 % to 150 %, with its value and "Restablecer". */
function ZoomRow({ label, value, onChange }: { label: string; value: number; onChange: (value: number) => void }) {
  const inputId = useId();
  return (
    <div className={styles.settingsRow}>
      <label htmlFor={inputId} className={styles.settingsLabel}>
        {label}
      </label>
      <input
        id={inputId}
        type="range"
        className={styles.zoomSlider}
        min={MIN_ZOOM}
        max={MAX_ZOOM}
        step={ZOOM_STEP}
        value={value}
        aria-valuetext={formatZoom(value)}
        onChange={(event) => onChange(Number(event.target.value))}
      />
      <output htmlFor={inputId} className={styles.zoomValue}>
        {formatZoom(value)}
      </output>
      <Button
        variant="plain"
        size="compact"
        disabled={isActualSize(value)}
        onClick={() => onChange(1)}
        aria-label={`Restablecer ${label.toLowerCase()}`}
      >
        Restablecer
      </Button>
    </div>
  );
}
