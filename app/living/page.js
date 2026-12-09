"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import interior from "../../portfolio-assets/PORTFOLIO_F05_INTERIOR_DISCOVERY.png";
import horizon from "../../portfolio-assets/PORTFOLIO_F09_RETURN_TO_NATURE.png";
import styles from "./living.module.css";

const projects = [
  { name: "Second Source", type: "Developer tooling", summary: "A local-first investigation and verification workflow for authorized HTTP APIs. The bundled demo reconstructs behavior and checks held-out cases without requiring an AI key.", steps: ["Observe", "Reconstruct", "Verify"], url: "https://github.com/Ankit6149/second-source", status: "Released CLI · experimental" },
  { name: "Hardware Studio", type: "Engineering workspace", summary: "A browser-based experiment in organizing design artifacts, frozen revisions, build evidence and engineering handoffs. Not a substitute for qualified manufacturing review.", steps: ["Import", "Freeze", "Review"], url: "https://github.com/Ankit6149/hardware-studio", status: "Experimental" },
  { name: "SignalFlow Studio", type: "Evidence-aware content workflows", summary: "An approval-first workflow for turning a thought, lesson or release note into reviewable drafts while retaining context and evidence. Manual publication remains the accepted owner workflow.", steps: ["Source", "Draft", "Review"], url: "https://github.com/Ankit6149/SignalFlow-Studio", status: "In development" },
  { name: "Skribly", type: "Desktop annotation", summary: "An exploration of contextual notes and annotations that return with the desktop context they belong to. Built around Windows, Tauri, Rust and React; public downloads remain disabled.", steps: ["Context", "Annotate", "Return"], url: "https://github.com/Ankit6149/skribly", status: "In development" }
];

const notes = ["The act of noticing.", "From life to signals.", "From thought to creation."];

function Botanical({ page }) {
  return (
    <svg viewBox="0 0 190 200" fill="none" stroke="#4f7155" strokeWidth="1.1" aria-hidden="true">
      <g opacity=".45" strokeWidth=".7"><circle cx="96" cy="100" r="81" strokeDasharray="2 5"/><path d="M96 14V186M13 100H179M12 182H178M15 178V186M175 178V186"/></g>
      {page === 0 ? <>
        <path d="M89 190C68 145 110 112 98 73S104 23 111 8"/>
        <g fill="#74936a29"><path d="M89 153Q20 147 24 93Q73 104 89 153Z"/><path d="M99 120Q116 58 169 65Q157 114 99 120Z"/><path d="M99 86Q37 75 42 28Q93 43 99 86Z"/><path d="M106 55Q130 7 164 17Q155 57 106 55Z"/><path d="M110 31Q86 7 111 2Q136 13 110 31Z"/></g>
        <path d="M89 153L24 93M99 120L169 65M99 86L42 28M106 55L164 17" opacity=".7"/>
      </> : page === 1 ? <>
        <path d="M8 106H36L47 89L57 121L68 72L82 110H104L116 94L126 116L139 83L150 106H182" strokeWidth="1.5"/>
        <path d="M12 140Q30 112 48 140T84 140T120 140T156 140T180 140" opacity=".6"/>
        <g fill="#76936e"><circle cx="68" cy="72" r="3"/><circle cx="139" cy="83" r="3"/></g>
      </> : <>
        <g strokeWidth="1.3"><rect x="33" y="30" width="124" height="38" rx="5"/><rect x="33" y="81" width="124" height="38" rx="5"/><rect x="33" y="132" width="124" height="38" rx="5"/><path d="M95 68V81M95 119V132"/></g>
        <g fontFamily="Arial" fontSize="10" fill="#45634b" stroke="none" textAnchor="middle"><text x="95" y="53">OBSERVE</text><text x="95" y="104">UNDERSTAND</text><text x="95" y="155">BUILD</text></g>
      </>}
    </svg>
  );
}

function LivingSpecimen() {
  const nodes = Array.from({length: 48}, (_, i) => {
    const a = i * 2.399963;
    const r = Math.sqrt((i + 1) / 48) * 174;
    return {x: 250 + Math.cos(a) * r, y: 250 + Math.sin(a) * r};
  });
  const connections = [];
  for (let i = 0; i < nodes.length; i++) {
    for (let j = i + 1; j < nodes.length; j++) {
      const a = nodes[i], b = nodes[j];
      if (Math.hypot(a.x - b.x, a.y - b.y) < 67) connections.push({a,b,key: i + "-" + j});
    }
  }
  return (
    <svg viewBox="0 0 500 500" role="img" aria-label="Illustrative animated network of interconnected nodes, not measured research data">
      <defs><radialGradient id="living-halo"><stop stopColor="#cfdfb3" stopOpacity=".45"/><stop offset="1" stopColor="#cfdfb3" stopOpacity="0"/></radialGradient></defs>
      <g stroke="#b4cba3" fill="none" opacity=".24">
        {[60,110,160,205].map(r => <circle key={r} cx="250" cy="250" r={r} strokeDasharray="2 7"/>)}
        <path d="M250 32V468M32 250H468" strokeDasharray="3 10"/>
      </g>
      <g className={styles.orbit}>
        {connections.map(({a,b,key}) => <path key={key} d={"M"+a.x+" "+a.y+"L"+b.x+" "+b.y} stroke="#a7c69a" strokeOpacity=".35" fill="none" />)}
        {connections.filter((_,i)=>i%8===0).map(({a,b,key})=><path key={"signal-"+key} className={styles.signal} d={"M"+a.x+" "+a.y+"L"+b.x+" "+b.y} stroke="#d9c9a4" strokeWidth="1.6" fill="none"/>)}
        {nodes.map((n,i)=><g key={i}><circle cx={n.x} cy={n.y} r="9" fill="url(#living-halo)" className={styles.pulse}/><circle cx={n.x} cy={n.y} r={i%7===0?4:2.5} fill={i%7===0?"#e3c99a":"#bfd1ab"}/></g>)}
      </g>
      <g fill="#c6d1bc" fontFamily="Arial" fontSize="10" letterSpacing="2"><text x="30" y="28">FIELD STUDY / 03</text><text x="470" y="479" textAnchor="end">SENSE · RESPOND · ADAPT</text></g>
    </svg>
  );
}

export default function LivingPage() {
  const root = useRef(null), plate = useRef(null), book = useRef(null), nav = useRef(null);
  const [paused, setPaused] = useState(false);
  const [page, setPage] = useState(0);
  const [selected, setSelected] = useState(0);
  const project = projects[selected];

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setPaused(preference.matches);
    sync();
    preference.addEventListener("change", sync);
    return () => preference.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const host = root.current;
    if (!host) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) entry.target.dataset.active = String(entry.isIntersecting);
    }, { rootMargin: "40px" });
    host.querySelectorAll("[data-motion-region]").forEach(el => observer.observe(el));
    const updateNav = () => {
      if (nav.current) nav.current.dataset.solid = String(window.scrollY > 100);
    };
    updateNav();
    window.addEventListener("scroll", updateNav, { passive: true });
    return () => { observer.disconnect(); window.removeEventListener("scroll", updateNav); };
  }, []);

  useEffect(() => {
    if (paused || !window.matchMedia("(pointer: fine) and (min-width: 768px)").matches) {
      plate.current?.style.removeProperty("--x");
      plate.current?.style.removeProperty("--y");
      book.current?.style.removeProperty("--rx");
      book.current?.style.removeProperty("--ry");
      return;
    }
    const hero = plate.current?.closest("section");
    const notebook = book.current?.parentElement;
    const bindings = [];
    function attach(surface, target, apply) {
      if (!surface || !target) return;
      let x=0,y=0,tx=0,ty=0,vx=0,vy=0,raf=0,last=0;
      function tick(now) {
        raf=0;
        const dt=Math.min((now-(last||now))/1000,.032);
        last=now;
        vx+=(tx-x)*dt*52; vy+=(ty-y)*dt*52;
        vx*=Math.exp(-dt*10); vy*=Math.exp(-dt*10);
        x+=vx*dt; y+=vy*dt;
        apply(target,x,y);
        if(Math.abs(tx-x)+Math.abs(ty-y)+Math.abs(vx)+Math.abs(vy)>.002) raf=requestAnimationFrame(tick);
        else { x=tx; y=ty; vx=vy=0; apply(target,x,y); last=0; }
      }
      function start(){if(!raf)raf=requestAnimationFrame(tick);}
      function move(e){const r=surface.getBoundingClientRect();tx=Math.max(-1,Math.min(1,(e.clientX-r.left)/r.width*2-1));ty=Math.max(-1,Math.min(1,(e.clientY-r.top)/r.height*2-1));start();}
      function leave(){tx=ty=0;start();}
      surface.addEventListener("pointermove",move,{passive:true}); surface.addEventListener("pointerleave",leave);
      bindings.push(()=>{surface.removeEventListener("pointermove",move);surface.removeEventListener("pointerleave",leave);if(raf)cancelAnimationFrame(raf);apply(target,0,0);});
    }
    attach(hero,plate.current,(el,x,y)=>{el.style.setProperty("--x",(-x*17)+"px");el.style.setProperty("--y",(-y*10)+"px");});
    attach(notebook,book.current,(el,x,y)=>{el.style.setProperty("--rx",(5-y*10)+"deg");el.style.setProperty("--ry",(-8+x*14)+"deg");});
    return ()=>bindings.forEach(clean=>clean());
  }, [paused]);

  function turn(event) {
    setPage((old)=>(old+1)%notes.length);
    if (!paused && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      event.currentTarget.animate([{transform:"translateZ(10px)"},{transform:"translateZ(35px) rotateY(-12deg)"},{transform:"translateZ(10px)"}],{duration:600,easing:"cubic-bezier(.2,.8,.2,1)"});
    }
  }

  return (
    <div className={styles.root} ref={root} data-paused={paused}>
      <a className={styles.skip} href="#story">Skip to content</a>
      <header ref={nav} className={styles.nav}>
        <a className={styles.brand} href="#arrival">Ankit Bhardwaj<span aria-hidden="true">.</span></a>
        <nav className={styles.navLinks} aria-label="Portfolio navigation">
          <a href="#story">Story</a><a href="#research">Research</a><a href="#work">Work</a><a href="#person">Beyond</a><a href="#contact">Contact</a>
        </nav>
        <button className={styles.motion} type="button" aria-pressed={paused} onClick={()=>setPaused(v=>!v)}>{paused?"Play motion":"Pause motion"}</button>
      </header>
      <main>
        <section id="arrival" className={styles.hero} data-motion-region data-active="true">
          <div className={styles.camera} aria-hidden="true">
            <div ref={plate} className={styles.plate}>
              <Image src="/portfolio-world/frames/master/frame-0001.webp" alt="" fill priority unoptimized sizes="100vw"/>
              <div className={styles.river}/>
            </div>
          </div>
          <div className={styles.atmosphere} aria-hidden="true"><div className={styles.mist}/><div className={styles.light}/></div>
          <div className={styles.grade} aria-hidden="true"/>
          <div className={styles.heroContent}>
            <p className={styles.eyebrow}>A world in continuous discovery</p>
            <h1><span className={styles.line}><span>Curiosity is</span></span><span className={styles.line}><span>the <em>thread.</em></span></span></h1>
            <p className={styles.intro}>From biology to signals, from sketches to software. Different ways of looking at the same world.</p>
            <div className={styles.heroActions}><a className={styles.pill} href="#story">Discover my story <span className={styles.round} aria-hidden="true">↓</span></a><a className={styles.quiet} href="#work">Explore selected work ↗</a></div>
          </div>
          <div className={styles.heroFoot}><span>01 <i/> Arrival</span><span>Scroll to explore ↓</span></div>
        </section>
        <section id="story" className={styles.section+" "+styles.story}>
          <div className={styles.storyCopy}>
            <p className={styles.eyebrow}>02 / Origins</p>
            <h2>Before software,<br/>there were <em>questions.</em></h2>
            <p>Biology first drew me to the complexity of living things. Instrumentation and Control at NSUT introduced signals, feedback and measurement. Software became another way to turn those questions into something useful.</p>
            <p>The medium changed. The curiosity remained.</p>
          </div>
          <div className={styles.storyVisual}>
            <div className={styles.interior}><Image src={interior} alt="" fill sizes="(max-width: 900px) 85vw, 43vw" quality={78}/></div>
            <div className={styles.book} ref={book}>
              <div className={styles.sheet} aria-hidden="true"/><div className={styles.sheet} aria-hidden="true"/>
              <button type="button" className={styles.paper} onClick={turn} aria-label={"Turn field notebook page "+(page+1)+" of "+notes.length}>
                <span className={styles.paperMeta}>Field notes / 0{page+1}</span><span className={styles.paperRule}/>
                <Botanical page={page}/>
                <span className={styles.paperTitle} aria-live="polite">{notes[page]}</span><span className={styles.paperMeta}>Turn the page ↗</span>
              </button>
            </div>
          </div>
        </section>
        <div className={styles.systemWrap}>
          <section id="research" className={styles.section+" "+styles.systems} data-motion-region data-active="false">
            <div><p className={styles.eyebrow}>03 / Living systems</p><h2>Everything<br/><em>connects.</em></h2><p>My research on EEG-based emotion recognition brought biology, signal processing and machine learning together. I remain interested in how systems sense, respond and adapt.</p><a className={styles.systemLink} href="https://link.springer.com/chapter/10.1007/978-3-032-15407-1_18" target="_blank" rel="noreferrer">Explore Emotion-H Net ↗</a></div>
            <div className={styles.specimen}><LivingSpecimen/></div>
          </section>
        </div>
        <section id="work" className={styles.section+" "+styles.work}>
          <div className={styles.workHeading}><div><p className={styles.eyebrow}>04 / Making</p><h2>Ideas made <em>real.</em></h2></div><p>A selection of experiments and tools, built around specific problems.</p></div>
          <div className={styles.workGrid}>
            <div className={styles.projectList} aria-label="Choose a project">
              {projects.map((p,i)=><button type="button" key={p.name} className={styles.project} aria-pressed={i===selected} onClick={()=>setSelected(i)}><span className={styles.projectNo}>0{i+1}</span><span><strong>{p.name}</strong><small>{p.type}</small></span><span className={styles.projectArrow} aria-hidden="true">↗</span></button>)}
            </div>
            <article className={styles.projectStage} aria-live="polite">
              <div className={styles.swap} key={project.name}><p className={styles.caption}>{project.status}</p><h3>{project.name}</h3><p>{project.summary}</p><div className={styles.diagram} aria-label="Illustrative project workflow">{project.steps.map((step,i)=><span key={step}>{i+1}. {step}</span>)}</div><p className={styles.caption}>Workflow illustration · not a product screenshot</p></div>
              <a className={styles.projectLink} href={project.url} target="_blank" rel="noreferrer">Inspect repository ↗</a>
            </article>
          </div>
        </section>
        <section id="person" className={styles.person}>
          <Image src={horizon} alt="" fill sizes="100vw" quality={80}/>
          <div className={styles.section}><p className={styles.eyebrow}>05 / Beyond the screen</p><h2>There is more<br/><em>to the story.</em></h2><p>Drawing, music, basketball, nature and architecture are different ways I pay attention to the world. The things I make are only one part of who I am.</p></div>
        </section>
        <section id="contact" className={styles.section+" "+styles.close}>
          <div><p className={styles.eyebrow}>06 / A continuing story</p><h2>The questions <em>continue.</em></h2><p>Ankit Bhardwaj · Engineering graduate, NSUT. Interested in software engineering, research and useful tools.</p></div>
          <div className={styles.links}><a href="https://github.com/Ankit6149" target="_blank" rel="noreferrer">GitHub <span>↗</span></a><a href="https://www.linkedin.com/in/ankit-bhardwaj-6b9b62221/" target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a><a href="https://orcid.org/0009-0005-3408-0058" target="_blank" rel="noreferrer">ORCID <span>↗</span></a><a href="#arrival">Back to arrival <span>↑</span></a></div>
        </section>
      </main>
      <footer className={styles.footer}><span>© {new Date().getFullYear()} Ankit Bhardwaj</span><span>Designed around curiosity.</span></footer>
    </div>
  );
}
