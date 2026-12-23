import type { Metadata } from "next";
import Link from "next/link";
import LadderDemo from "@/components/LadderDemo";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: { absolute: `${site.name} | PLC Programming, Robotics and Machine Troubleshooting` },
  description:
    "PLC programming, HMI and SCADA, industrial robot integration and machine troubleshooting. L & N Tech also builds dashboards and custom software for your plant.",
  alternates: { canonical: "/" },
};

const steps = [
  ["Make it safe", "Isolate power, check the e-stop and safety circuits, and note exactly what state the machine stopped in."],
  ["Read the fault", "Pull the PLC diagnostics, drive and robot alarms and HMI messages before touching anything."],
  ["Trace it", "Follow the signal from the program to the input or output, the wiring, the sensor or the network link."],
  ["Fix and prove it", "Repair or correct the logic, run the cycle several times and leave a short record of the change."],
];

export default function Home() {
  return (
    <>
      <div className="wrap hero">
        <div>
          <span className="mono eyebrow">PLC · Robotics · Machine support</span>
          <h1>We program the machines that run your plant.</h1>
          <p className="lead">
            L &amp; N Tech writes PLC logic, integrates industrial robots and gets stopped machines running again. When you need
            software around the machine, we build that too.
          </p>
          <div className="cta">
            <Link className="btn" href="/contact">Request a quote</Link>
            <Link className="btn ghost" href="/services">See what we do</Link>
          </div>
          <ul className="tags mono">
            <li>PLC</li><li>HMI</li><li>SCADA</li><li>Robots</li><li>Breakdown support</li>
          </ul>
        </div>
        <LadderDemo />
      </div>

      <section className="wrap s" id="services" aria-labelledby="services-h">
        <div className="sec-head">
          <span className="mono eyebrow">What we do</span>
          <h2 id="services-h">Control systems, robots and breakdown support</h2>
          <p>From a new machine to a line that stopped this morning. The engineer who writes the program is the same one who fixes it on the floor.</p>
        </div>
        <div className="grid">
          {services.map((s, i) => (
            <article key={s.slug} className={`card${i === 0 ? " feature" : ""}`}>
              <span className="mono">{s.label}</span>
              <h3><Link href={`/services/${s.slug}`}>{s.title}</Link></h3>
              <p>{s.summary}</p>
              <ul>{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              <Link className="more" href={`/services/${s.slug}`} aria-label={`Read more about ${s.label}`}>Read more →</Link>
            </article>
          ))}
        </div>
      </section>

      <div className="deep-band">
        <section className="wrap s" id="troubleshooting" aria-labelledby="ts-h">
          <div className="sec-head">
            <span className="mono eyebrow">Troubleshooting</span>
            <h2 id="ts-h">When a machine stops, here is how we find out why</h2>
            <p>Downtime costs more every hour. We work in a fixed order so we do not guess and replace parts that were fine.</p>
          </div>
          <ol className="steps">
            {steps.map(([h, p]) => (
              <li key={h}><h3>{h}</h3><p>{p}</p></li>
            ))}
          </ol>
          <div className="faults">
            <div>
              <h3>Faults we see most often</h3>
              <ul>
                <li><b>Sensors</b> misaligned, dirty or failed</li>
                <li><b>Wiring</b> loose terminals and damaged cable</li>
                <li><b>Communication</b> drop-outs between PLC, drive and HMI</li>
                <li><b>Drives and motors</b> overload and parameter faults</li>
                <li><b>Program logic</b> that broke after a past modification</li>
              </ul>
            </div>
            <div>
              <h3>What helps us start faster</h3>
              <ul>
                <li><b>Machine</b> make, model and what it was doing</li>
                <li><b>Controller</b> PLC brand and any fault message</li>
                <li><b>History</b> what changed recently</li>
                <li><b>Photos</b> of the panel and the HMI screen</li>
                <li><b>Backup</b> of the program, if you have one</li>
              </ul>
            </div>
          </div>
          <div className="cta">
            <Link className="btn" href="/services/machine-troubleshooting">How breakdown support works</Link>
            <Link className="btn ghost" href="/contact">Report a breakdown</Link>
          </div>
        </section>
      </div>

      <section className="wrap s" id="platforms" aria-labelledby="plat-h">
        <div className="sec-head">
          <span className="mono eyebrow">Platforms and industries</span>
          <h2 id="plat-h">Equipment we work on</h2>
        </div>
        <div className="plat">
          <div><h3>PLC &amp; HMI</h3><ul className="chips"><li>Siemens</li><li>Allen-Bradley</li><li>Mitsubishi</li><li>Delta</li><li>Omron</li><li>Schneider</li></ul></div>
          <div><h3>Robots &amp; drives</h3><ul className="chips"><li>FANUC</li><li>ABB</li><li>KUKA</li><li>Yaskawa</li><li>VFDs</li><li>Servo drives</li></ul></div>
          <div><h3>Industries</h3><ul className="chips"><li>Automotive</li><li>Manufacturing</li><li>Food &amp; beverage</li><li>Packaging</li><li>Pharma</li><li>Heavy engineering</li></ul></div>
        </div>
      </section>

      <section className="wrap" id="software" aria-labelledby="soft-h" style={{ paddingBottom: 72 }}>
        <div className="soft">
          <div className="intro">
            <span className="mono eyebrow">Also: software development</span>
            <h2 id="soft-h">Software for the shop floor and the office</h2>
            <p>Because we already know the machine side, we can build the software that connects it to the people who use the data.</p>
            <div className="cta"><Link className="btn ghost" href="/software-development">Software services</Link></div>
          </div>
          <dl>
            <dt>Production dashboards</dt><dd>Live machine status, counts and downtime reasons on any screen.</dd>
            <dt>Data logging and reports</dt><dd>PLC data stored in a database, with shift and daily reports.</dd>
            <dt>Web apps and admin tools</dt><dd>Maintenance requests, inventory and work orders built to your process.</dd>
            <dt>Machine-to-system links</dt><dd>OPC UA and Modbus connections to your ERP, Excel or cloud tools.</dd>
          </dl>
        </div>
      </section>

      <div className="cta-band">
        <div className="wrap in">
          <h2>Tell us what the machine is doing</h2>
          <Link className="btn" href="/contact">Request a quote</Link>
        </div>
      </div>
    </>
  );
}
