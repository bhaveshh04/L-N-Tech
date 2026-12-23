"use client";

import { useEffect, useRef, useState } from "react";

type State = { start: boolean; stop: boolean; motor: boolean };

const next = (p: State, patch: Partial<State>): State => {
  const n = { ...p, ...patch };
  n.motor = (n.start || n.motor) && !n.stop;
  return n;
};

export default function LadderDemo() {
  const [s, setS] = useState<State>({ start: false, stop: false, motor: true });
  const [note, setNote] = useState(
    "Press START and the motor seals itself in. Press STOP to drop it out. This is the circuit behind most conveyors and pumps."
  );
  const timers = useRef<number[]>([]);

  useEffect(() => {
    const t = timers.current;
    return () => t.forEach((id) => window.clearTimeout(id));
  }, []);

  function press(key: "start" | "stop") {
    setS((p) => next(p, { [key]: true }));
    setNote(
      key === "start"
        ? "START pressed. The Q0.0 contact closes and keeps the motor on after you let go."
        : "STOP pressed. The normally closed contact opens and the seal-in drops out."
    );
    const id = window.setTimeout(() => setS((p) => next(p, { [key]: false })), 450);
    timers.current.push(id);
  }

  const flowA = s.start || s.motor;
  const flowR = flowA && !s.stop;
  const w = (on: boolean) => `w${on ? " live" : ""}`;
  const b = (on: boolean) => `bar2${on ? " live" : ""}`;

  return (
    <div className="ladder">
      <div className="ladder-head mono">
        <span>Motor start / stop · Rung 1</span>
        <span className={`led${s.motor ? " on" : ""}`}>
          <i />
          <span>{s.motor ? "Motor run" : "Motor stopped"}</span>
        </span>
      </div>
      <svg
        viewBox="0 0 560 250"
        role="img"
        aria-label="Ladder logic diagram of a motor start stop circuit with a seal-in contact"
      >
        <line className="rail" x1="30" y1="30" x2="30" y2="220" />
        <line className="rail" x1="530" y1="30" x2="530" y2="220" />
        <path className="w live" d="M30 90 H100" />
        <path className="w live" d="M70 90 V160 H100" />
        <path className={w(flowA)} d="M120 90 H230" />
        <path className={w(s.motor)} d="M120 160 H170 V90" />
        <path className={w(flowR)} d="M250 90 H412" />
        <path className={w(flowR)} d="M448 90 H530" />
        <g>
          <line className={b(s.start)} x1="100" y1="74" x2="100" y2="106" />
          <line className={b(s.start)} x1="120" y1="74" x2="120" y2="106" />
        </g>
        <g>
          <line className={b(s.motor)} x1="100" y1="144" x2="100" y2="176" />
          <line className={b(s.motor)} x1="120" y1="144" x2="120" y2="176" />
        </g>
        <g>
          <line className={b(!s.stop)} x1="230" y1="74" x2="230" y2="106" />
          <line className={b(!s.stop)} x1="250" y1="74" x2="250" y2="106" />
          <line className="slash" x1="224" y1="108" x2="256" y2="72" />
        </g>
        <circle className={`coil${s.motor ? " live" : ""}`} cx="430" cy="90" r="18" />
        <text className="lbl" x="110" y="50" textAnchor="middle">I0.0</text>
        <text className="lbl n" x="110" y="64" textAnchor="middle">START</text>
        <text className="lbl" x="240" y="50" textAnchor="middle">I0.1</text>
        <text className="lbl n" x="240" y="64" textAnchor="middle">STOP (NC)</text>
        <text className="lbl" x="430" y="50" textAnchor="middle">Q0.0</text>
        <text className="lbl n" x="430" y="64" textAnchor="middle">MOTOR</text>
        <text className="lbl" x="110" y="198" textAnchor="middle">Q0.0</text>
        <text className="lbl n" x="110" y="212" textAnchor="middle">SEAL-IN</text>
      </svg>
      <div className="ladder-ctl">
        <button id="btn-start" type="button" onClick={() => press("start")}>START</button>
        <button id="btn-stop" type="button" onClick={() => press("stop")}>STOP</button>
      </div>
      <p className="ladder-note" aria-live="polite">{note}</p>
    </div>
  );
}
