import { useState, useEffect, useRef } from "react";
import "./App.css";

const STEPS = [
  { num: "01", title: "Upload Your Video", desc: "Drop any long-form video — podcast, webinar, interview, lecture. Up to 5GB, 3 hours max.", icon: "⬆" },
  { num: "02", title: "AI Analyzes Content", desc: "Our AI transcribes, detects hooks, emotion peaks, viral moments and scores every segment.", icon: "🧠" },
  { num: "03", title: "Clips Are Generated", desc: "Best segments are cut, subtitles burned in, hook titles added, reformatted to 9:16 vertical.", icon: "✂" },
  { num: "04", title: "Publish Everywhere", desc: "One click publishes directly to TikTok, Instagram Reels and YouTube Shorts simultaneously.", icon: "🚀" },
];

const FEATURES = [
  { icon: "🎯", color: "rgba(124,77,255,0.12)", title: "User-Directed AI", desc: 'Tell the AI your style — "funny", "educational", "sales-focused" — and every clip adapts.' },
  { icon: "📊", color: "rgba(0,229,160,0.1)", title: "Transparent Viral Scoring", desc: "See exactly WHY each clip was selected — hook score, emotion, pacing. No black box." },
  { icon: "🏷️", color: "rgba(224,64,251,0.1)", title: "White-Label Agency Mode", desc: "Process videos for clients under your own brand. Unlimited team members." },
  { icon: "⚡", color: "rgba(254,188,46,0.1)", title: "2x Faster Processing", desc: "Dedicated processing workers mean your clips are ready in minutes, not hours." },
];

const VS_ROWS = [
  ["Custom style prompts", "✓", "✗"],
  ["Transparent scoring", "✓", "✗"],
  ["White-label mode", "✓", "✗"],
  ["Direct social publish", "✓", "✓"],
  ["9:16 auto-format", "✓", "✓"],
  ["Hook title generation", "✓", "Partial"],
  ["Unlimited videos", "✓", "Paid only"],
  ["Agency accounts", "✓", "✗"],
];

const PLANS = [
  { name: "Starter", price: "29", videos: "10 videos / month", popular: false,
    features: ["AI viral detection","Auto subtitles","9:16 auto-format","3 social accounts","Download clips"], btn: "Get Started Free", btnStyle: "outline" },
  { name: "Pro", price: "59", videos: "50 videos / month", popular: true,
    features: ["Everything in Starter","Custom style prompts","Transparent scoring","Unlimited social accounts","Priority processing","Hook title AI"], btn: "Start Pro Trial", btnStyle: "filled" },
  { name: "Agency", price: "99", videos: "Unlimited videos", popular: false,
    features: ["Everything in Pro","White-label branding","Client management","Team members","API access","Dedicated support"], btn: "Contact Sales", btnStyle: "outline" },
];

function useInView() {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setInView(true); }, { threshold: 0.1 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);
  return [ref, inView];
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [heroRef, heroInView] = useInView();
  const [stepsRef, stepsInView] = useInView();
  const [featRef, featInView] = useInView();
  const [pricingRef, pricingInView] = useInView();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const iv = setInterval(() => setActiveStep(s => (s + 1) % 4), 2000);
    return () => clearInterval(iv);
  }, []);

  return (
    <div className="app">
      <nav className={`nav ${scrolled ? "scrolled" : ""}`}>
        <div className="nav-logo">
          <div className="logo-box">
            <svg width="16" height="16" viewBox="0 0 18 18" fill="none"><path d="M4 9l4 4 6-7" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <span className="logo-text">ClipGen<span>.AI</span></span>
        </div>
        <div className="nav-links">
          {["Features","How it works","Pricing","Compare"].map(l => <a key={l} href="#">{l}</a>)}
        </div>
        <button className="cta-btn">Get Started Free</button>
      </nav>

      <section className={`hero ${heroInView ? "visible" : ""}`} ref={heroRef}>
        <div className="glow g1"/><div className="glow g2"/><div className="grid-bg"/>
        <div className="live-badge"><span className="live-dot"/>Now beating Opus Clip &amp; Klap.ai</div>
        <h1>Turn Long Videos Into<br/><em>Viral Short Clips</em><br/>Automatically</h1>
        <p className="hero-p">Upload any long video. Our AI detects the best moments, cuts clips, adds subtitles, hook titles — and publishes directly to TikTok, Reels &amp; Shorts.</p>
        <div className="btn-row">
          <button className="cta-btn lg">Start Free Trial →</button>
          <button className="ghost-btn lg">▶ Watch Demo</button>
        </div>
        <div className="stats-row">
          {[{n:"2.4M+",l:"Views Generated"},{n:"152K",l:"Clips Created"},{n:"96",l:"Avg Viral Score"},{n:"10x",l:"Faster Than Manual"}].map((s,i)=>(
            <div key={s.l} className="stat-wrap">
              {i>0&&<div className="vdivider"/>}
              <div className="stat"><div className="stat-n">{s.n}</div><div className="stat-l">{s.l}</div></div>
            </div>
          ))}
        </div>
      </section>

      <section className="preview">
        <div className="preview-glow-border">
          <div className="preview-window">
            <div className="win-bar">
              <span className="dot r"/><span className="dot y"/><span className="dot g"/>
              <span className="win-url">app.clipgen.ai/dashboard</span>
            </div>
            <div className="mock">
              <div className="msidebar">
                <div className="mbrand">▶ ClipGen.AI</div>
                {["Dashboard","Projects","Uploads","Generated Clips","Social Accounts","Analytics"].map((item,i)=>(
                  <div key={item} className={`mnav ${i===0?"active":""}`}>{item}</div>
                ))}
              </div>
              <div className="mmain">
                <div className="mwelcome">Welcome back, Alex! 👋 <span className="mpro">Pro Plan</span></div>
                <div className="mupload">
                  <div className="mupicon">⬆</div>
                  <div className="muptxt">Drag &amp; drop your video here</div>
                  <div className="mupsub">MP4, MOV, AVI, MKV • Max 5GB • Max 3 hours</div>
                  <div className="mgenbtn">Generate Clips ✦</div>
                </div>
                <div className="mclips">
                  {[{s:94,t:"DISCIPLINE TODAY\nSUCCESS TOMORROW"},{s:87,t:"THE MIND IS\nEVERYTHING"},{s:81,t:"TAKE ACTION NOW"},{s:75,t:"FOCUS. PLAN.\nEXECUTE."}].map(c=>(
                    <div key={c.s} className="mclip">
                      <div className="mthumb"><span className="mscore">{c.s}</span><span className="mcaption">{c.t}</span></div>
                      <div className="mfoot"><span>Viral {c.s}</span><span className="mpub">Publish</span></div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="mpanel">
                <div className="mpanel-title">Monthly Analytics</div>
                <div className="mstats">
                  {[{v:"24",l:"Videos",c:"#7c4dff"},{v:"152",l:"Clips",c:"#00e5a0"},{v:"2.4M",l:"Views",c:"#e040fb"},{v:"87",l:"Score",c:"#febc2e"}].map(s=>(
                    <div key={s.l} className="mstat"><div style={{color:s.c,fontSize:18,fontWeight:700}}>{s.v}</div><div style={{fontSize:9,color:"rgba(255,255,255,0.3)"}}>{s.l}</div></div>
                  ))}
                </div>
                <div className="mchart">{[30,50,35,65,45,70,55,80,60,90,75,95].map((h,i)=><div key={i} className="mbar" style={{height:`${h}%`}}/>)}</div>
                <div className="mpanel-title" style={{marginTop:12}}>Connected Accounts</div>
                {["🎵 TikTok","📷 Instagram","▶ YouTube"].map(p=>(
                  <div key={p} className="mplatform"><span>{p}</span><span className="mconn">● Connected</span></div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={`section ${stepsInView?"visible":""}`} ref={stepsRef} id="how-it-works">
        <div className="inner">
          <div className="stag">How it works</div>
          <h2>From upload to viral<br/>in 4 simple steps</h2>
          <div className="steps">
            {STEPS.map((s,i)=>(
              <div key={s.num} className={`step ${activeStep===i?"active":""}`} style={{animationDelay:`${i*0.1}s`}}>
                <div className="step-badge">{s.num}</div>
                <div className="step-ico">{s.icon}</div>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
                {i<3&&<span className="sarrow">→</span>}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`section ${featInView?"visible":""}`} ref={featRef} id="features">
        <div className="inner feat-grid">
          <div>
            <div className="stag">Why ClipGen.AI</div>
            <h2>Built to beat<br/>the competition</h2>
            <p className="ssub">Everything Opus Clip and Klap.ai can't do — in one tool you own completely.</p>
            {FEATURES.map(f=>(
              <div key={f.title} className="feat-card">
                <div className="feat-ico" style={{background:f.color}}>{f.icon}</div>
                <div><h4>{f.title}</h4><p>{f.desc}</p></div>
              </div>
            ))}
          </div>
          <div className="vs-card">
            <h3>ClipGen.AI vs competitors</h3>
            <div className="vs-head"><span>Feature</span><span className="ours">ClipGen.AI</span><span>Opus/Klap</span></div>
            {VS_ROWS.map(([f,o,t])=>(
              <div key={f} className="vs-row">
                <span className="vs-f">{f}</span>
                <span className={`vs-v ours ${o==="✓"?"chk":""}`}>{o}</span>
                <span className={`vs-v ${t==="✗"?"crs":""}`}>{t}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={`section ${pricingInView?"visible":""}`} ref={pricingRef} id="pricing" style={{textAlign:"center"}}>
        <div className="inner">
          <div className="stag" style={{display:"inline-block"}}>Pricing</div>
          <h2>Simple, transparent pricing</h2>
          <p className="ssub" style={{margin:"0 auto 48px"}}>Start free. Scale as you grow. Cancel anytime.</p>
          <div className="pgrid">
            {PLANS.map((plan,i)=>(
              <div key={plan.name} className={`pcard ${plan.popular?"pop":""}`} style={{animationDelay:`${i*0.1}s`}}>
                {plan.popular&&<div className="pop-badge">Most Popular</div>}
                <div className="pname">{plan.name}</div>
                <div className="pprice">€<span>{plan.price}</span></div>
                <div className="pperiod">/month</div>
                <div className="pvideos">{plan.videos}</div>
                <div className="pfeats">
                  {plan.features.map(f=><div key={f} className="pfeat"><span className="ptick">✓</span>{f}</div>)}
                </div>
                <button className={plan.btnStyle==="filled"?"cta-btn pfull":"ghost-btn pfull"}>{plan.btn}</button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="cta-wrap">
        <div className="cta-box">
          <div className="cta-glow"/>
          <h2>Ready to go viral?</h2>
          <p>Join thousands of creators turning long videos into viral clips — automatically.</p>
          <div className="btn-row">
            <button className="cta-btn lg">Start Free Trial — No card needed</button>
            <button className="ghost-btn lg">Schedule a Demo</button>
          </div>
        </div>
      </section>

      <footer>
        <div className="nav-logo">
          <div className="logo-box sm"><svg width="12" height="12" viewBox="0 0 18 18" fill="none"><path d="M4 9l4 4 6-7" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg></div>
          <span className="logo-text">ClipGen<span>.AI</span></span>
        </div>
        <div className="footer-links">{["Privacy","Terms","Contact"].map(l=><a key={l} href="#">{l}</a>)}</div>
        <div className="fcopy">© 2026 ClipGen.AI — All rights reserved</div>
      </footer>
    </div>
  );
}
