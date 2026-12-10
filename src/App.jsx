import React,{useState} from "react";
import {motion} from "framer-motion";
import {Activity,ArrowUpRight,Send,BarChart3,ShieldCheck,BookOpen,Target,Menu,X,ChevronDown,CheckCircle2,Zap,LineChart} from "lucide-react";

// Replace this placeholder with your actual public Telegram channel URL.
const TELEGRAM_URL="https://t.me/YOUR_CHANNEL_USERNAME";
const fade={hidden:{opacity:0,y:22},show:{opacity:1,y:0,transition:{duration:.6,ease:[.22,1,.36,1]}}};
const features=[
 [BarChart3,"NIFTY market updates","Follow key NIFTY movements and educational market-level analysis."],
 [Activity,"BANK NIFTY insights","Explore BANK NIFTY trends, price action and market structure."],
 [LineChart,"Technical analysis","Learn chart reading, support, resistance and common indicators."],
 [Target,"Important levels","Understand how traders identify and interpret key market zones."],
 [BookOpen,"Learning resources","Beginner-friendly content to build your market knowledge."],
 [ShieldCheck,"Risk awareness","Learn why position sizing and risk management matter."]
];
const faqs=[
 ["Is the community free?","Yes, the Telegram community is intended to be free to access."],
 ["What updates are shared?","NIFTY and BANK NIFTY market updates, technical-analysis education and market insights."],
 ["Is it suitable for beginners?","Beginners can explore educational material. Derivatives trading is complex and risky."],
 ["Are profits guaranteed?","No. No profit, accuracy or return is guaranteed. Trading can result in losses."],
 ["How do I join?","Click any Join Telegram button. It opens the channel URL configured by the website owner."]
];
function Chart(){
 const candles=Array.from({length:27},(_,i)=>({x:12+i*12,y:115-Math.sin(i*.55)*17-i*1.35+(i%4)*5,h:12+(i%5)*4,up:i%5!==1&&i%4!==0}));
 return <div className="chart">
  <div className="flex justify-between items-center gap-3"><div><p className="text-xs uppercase tracking-[.2em] text-muted">Market overview · illustrative</p><h3 className="mt-2 text-xl font-bold">NIFTY 50 <span className="text-xs text-neon">DEMO CHART</span></h3></div><span className="rounded-full border border-neon/20 bg-neon/10 px-3 py-2 text-xs text-neon">● Sample data</span></div>
  <div className="relative mt-6 h-52 overflow-hidden rounded-xl" style={{backgroundImage:"linear-gradient(#ffffff09 1px,transparent 1px),linear-gradient(90deg,#ffffff09 1px,transparent 1px)",backgroundSize:"28px 28px"}}>
   <svg viewBox="0 0 350 170" className="h-full w-full" role="img" aria-label="Illustrative animated candlestick chart">
    <motion.path d="M0 145 C45 130 55 139 90 110 S145 120 175 88 S230 92 260 62 S310 70 350 28" fill="none" stroke="#00f5a0" strokeWidth="2" initial={{pathLength:0}} animate={{pathLength:1}} transition={{duration:2}}/>
    {candles.map((c,i)=><motion.g key={i} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:i*.035}}><line x1={c.x} x2={c.x} y1={c.y-8} y2={c.y+c.h+8} stroke={c.up?"#00e99a":"#f87171"} strokeWidth="1.2"/><rect x={c.x-3} y={c.y} width="6" height={c.h} rx="1" fill={c.up?"#00e99a":"#f87171"}/></motion.g>)}
   </svg>
  </div>
  <div className="mt-4 grid grid-cols-3 gap-2">{["NIFTY 50","BANK NIFTY","INDIA VIX"].map(v=><div key={v} className="rounded-xl border border-white/10 bg-white/[.025] p-3"><p className="text-[10px] text-muted">{v}</p><p className="mt-1 text-xs">Sample index</p></div>)}</div>
  <p className="mt-3 text-[10px] leading-relaxed text-muted">Simulated chart and sample labels only. This is not live market data or a trade recommendation.</p>
 </div>;
}
export default function App(){
 const [menu,setMenu]=useState(false),[faq,setFaq]=useState(0);
 const join=e=>{if(TELEGRAM_URL.includes("YOUR_CHANNEL_USERNAME")){e.preventDefault();alert("Please replace YOUR_CHANNEL_USERNAME in src/App.jsx with your real Telegram channel URL.");}};
 const links=[["Features","#features"],["How to join","#how"],["FAQs","#faq"]];
 return <div className="min-h-screen overflow-hidden bg-ink text-white">
  <div className="pointer-events-none fixed inset-0" style={{background:"radial-gradient(ellipse at 15% 10%,#00f5a018,transparent 35%),radial-gradient(ellipse at 85% 45%,#00b46e12,transparent 30%)"}}/>
  <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-ink/85 backdrop-blur-xl"><nav className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 lg:px-8">
   <a href="#home" className="flex items-center gap-3"><span className="grid h-10 w-10 place-items-center rounded-xl border border-neon/30 bg-neon/10 text-neon"><Activity/></span><span className="text-sm font-black tracking-[.12em]">ZERO TO HERO <small className="block text-[10px] tracking-[.28em] text-neon">CALLS</small></span></a>
   <div className="hidden items-center gap-8 md:flex">{links.map(([l,h])=><a key={l} href={h} className="text-sm text-gray-300 hover:text-neon">{l}</a>)}<a href={TELEGRAM_URL} onClick={join} className="btn">Join Telegram <ArrowUpRight size={16}/></a></div>
   <button className="rounded-lg border border-white/10 p-2 md:hidden" onClick={()=>setMenu(!menu)} aria-label="Toggle menu">{menu?<X/>:<Menu/>}</button>
  </nav>{menu&&<div className="border-t border-white/10 bg-ink p-5 md:hidden">{links.map(([l,h])=><a key={l} href={h} onClick={()=>setMenu(false)} className="block py-3">{l}</a>)}<a href={TELEGRAM_URL} onClick={join} className="btn mt-3 w-full">Join Telegram <ArrowUpRight size={16}/></a></div>}</header>
  <main className="relative z-10">
   <section id="home" className="mx-auto grid min-h-[680px] max-w-7xl items-center gap-8 px-5 pb-16 pt-28 md:grid-cols-2 md:gap-10 lg:min-h-[740px] lg:gap-14 lg:px-8">
    <motion.div initial="hidden" animate="show" transition={{staggerChildren:.12}}>
     <motion.div variants={fade} className="mb-7 inline-flex items-center gap-2 rounded-full border border-neon/25 bg-neon/[.07] px-4 py-2 text-xs font-semibold text-neon"><span className="dot"/> FREE TRADING COMMUNITY</motion.div>
     <motion.h1 variants={fade} className="text-5xl font-black leading-[1.05] tracking-[-.055em] sm:text-6xl lg:text-7xl">TRADE SMARTER.<br/><span className="text-neon" style={{textShadow:"0 0 35px #00f5a040"}}>STAY INFORMED.</span></motion.h1>
     <motion.p variants={fade} className="mt-7 max-w-xl text-base leading-8 text-gray-400 sm:text-lg">Join <b className="text-white">Zero To Hero Calls</b> for NIFTY & BANK NIFTY market updates, technical-analysis education and insights to help you understand the market.</motion.p>
     <motion.div variants={fade} className="mt-8 flex flex-wrap gap-4 text-sm text-gray-300">{["Free Telegram access","Market-focused updates","Risk-awareness learning"].map(t=><span key={t} className="flex items-center gap-2"><CheckCircle2 size={16} className="text-neon"/>{t}</span>)}</motion.div>
     <motion.div variants={fade} className="mt-10 flex flex-col gap-4 sm:flex-row"><a href={TELEGRAM_URL} onClick={join} className="btn"><Send size={18}/> JOIN FREE ON TELEGRAM <ArrowUpRight size={18}/></a><a href="#features" className="rounded-full border border-white/15 px-6 py-4 text-center text-xs font-bold hover:border-neon/40">Explore community ↓</a></motion.div>
     <motion.p variants={fade} className="mt-5 text-xs text-muted">No subscription fee · Educational content · No guaranteed returns</motion.p>
    </motion.div>
    <motion.div initial={{opacity:0,y:25}} animate={{opacity:1,y:0}} transition={{duration:.8,delay:.3}}><Chart/></motion.div>
   </section>
   <section className="border-y border-white/[.06] bg-white/[.018]"><div className="mx-auto grid max-w-7xl gap-5 px-5 py-8 sm:grid-cols-3 lg:px-8">{[["FOCUS","NIFTY 50"],["FOCUS","BANK NIFTY"],["COMMUNITY","FREE TELEGRAM ACCESS"]].map(([a,b])=><div key={b} className="flex items-center gap-4"><span className="grid h-11 w-11 place-items-center rounded-xl bg-neon/10 text-neon"><Zap/></span><div><p className="text-[10px] tracking-[.2em] text-muted">{a}</p><p className="mt-1 text-sm font-bold">{b}</p></div></div>)}</div></section>
   <section id="features" className="section"><motion.div variants={fade} initial="hidden" whileInView="show" viewport={{once:true}} className="mx-auto max-w-2xl text-center"><p className="eyebrow">INSIDE THE COMMUNITY</p><h2 className="heading">Everything focused on <span className="text-neon">market understanding.</span></h2><p className="copy">Explore market updates and learning resources designed around NIFTY and BANK NIFTY.</p></motion.div>
    <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{features.map(([Icon,title,desc],i)=><motion.article key={title} className="card" initial={{opacity:0,y:22}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{delay:i*.08}}><span className="mb-7 grid h-12 w-12 place-items-center rounded-xl border border-neon/20 bg-neon/[.07] text-neon"><Icon/></span><p className="mb-2 text-xs tracking-[.18em] text-neon">0{i+1}</p><h3 className="text-lg font-bold">{title}</h3><p className="mt-3 text-sm leading-7 text-muted">{desc}</p></motion.article>)}</div>
   </section>
   <section className="section pt-4"><div className="grid items-center gap-12 rounded-3xl border border-neon/15 bg-gradient-to-br from-neon/[.08] to-panel p-7 sm:p-12 lg:grid-cols-2"><div><p className="eyebrow">WHY ZERO TO HERO CALLS</p><h2 className="heading">A clearer way to <span className="text-neon">follow the market.</span></h2><p className="copy">Build familiarity with market structure, technical concepts and risk awareness. Use the community as an educational resource—not as a promise of trading results.</p><a href={TELEGRAM_URL} onClick={join} className="btn mt-8">Join the free community <ArrowUpRight size={18}/></a></div><div className="grid grid-cols-2 gap-3">{["Market context","Technical concepts","Beginner friendly","Risk awareness"].map((t,i)=><div key={t} className="rounded-2xl border border-white/10 bg-ink/60 p-5"><span className="text-2xl font-black text-neon">0{i+1}</span><p className="mt-5 text-sm font-semibold">{t}</p></div>)}</div></div></section>
   <section id="how" className="section"><div className="text-center"><p className="eyebrow">GET STARTED</p><h2 className="heading">Join in <span className="text-neon">3 simple steps.</span></h2></div><div className="mt-12 grid gap-5 md:grid-cols-3">{[["01","Tap the join button","Choose any Join Telegram button on this page."],["02","Open Telegram","You’ll be taken to the channel link."],["03","Explore the updates","Read the market updates and educational content."]].map(([n,t,d])=><div key={n} className="card"><span className="text-4xl font-black text-neon/70">{n}</span><h3 className="mt-6 text-lg font-bold">{t}</h3><p className="mt-3 text-sm leading-7 text-muted">{d}</p></div>)}</div></section>
   <section id="faq" className="section"><div className="mx-auto max-w-2xl text-center"><p className="eyebrow">GOT QUESTIONS?</p><h2 className="heading">Frequently asked <span className="text-neon">questions.</span></h2></div><div className="mx-auto mt-10 max-w-3xl space-y-3">{faqs.map(([q,a],i)=><div key={q} className="overflow-hidden rounded-2xl border border-white/10 bg-panel/80"><button onClick={()=>setFaq(faq===i?-1:i)} className="flex w-full items-center justify-between gap-4 p-5 text-left text-sm font-semibold"><span>{q}</span><ChevronDown className={faq===i?"rotate-180 text-neon":"text-neon"}/></button>{faq===i&&<p className="px-5 pb-5 text-sm leading-7 text-muted">{a}</p>}</div>)}</div></section>
   <section className="px-5 pb-24"><div className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-neon/20 bg-panel px-6 py-16 text-center"><p className="eyebrow">YOUR MARKET LEARNING JOURNEY</p><h2 className="mx-auto mt-4 max-w-2xl text-3xl font-black sm:text-5xl">Ready to explore the markets <span className="text-neon">smarter?</span></h2><p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-muted">Join Zero To Hero Calls and stay connected with NIFTY & BANK NIFTY market updates.</p><a href={TELEGRAM_URL} onClick={join} className="btn mt-9"><Send size={18}/> JOIN ZERO TO HERO CALLS <ArrowUpRight size={18}/></a></div></section>
  </main>
  <footer className="border-t border-white/[.08] bg-black/30 px-5 py-10"><div className="mx-auto flex max-w-7xl flex-col gap-8 md:flex-row md:justify-between"><div><p className="font-black tracking-[.12em]">ZERO TO HERO <span className="text-neon">CALLS</span></p><p className="mt-3 max-w-sm text-xs leading-6 text-muted">A community focused on NIFTY and BANK NIFTY market updates and educational insights.</p></div><div className="max-w-xl"><p className="text-xs font-bold uppercase tracking-widest text-neon">Risk disclaimer</p><p className="mt-3 text-xs leading-6 text-muted">Trading in securities and derivatives, including index options, involves substantial risk and may not be suitable for everyone. Market updates are for educational and informational purposes only and are not investment advice or a recommendation to buy or sell. Losses can occur. No profit, accuracy or return is guaranteed. Please do your own research and consider seeking advice from a SEBI-registered investment adviser before making investment decisions.</p></div></div><div className="mx-auto mt-8 max-w-7xl border-t border-white/[.07] pt-5 text-[11px] text-muted">© {new Date().getFullYear()} Zero To Hero Calls. All rights reserved.</div></footer>
  <a href={TELEGRAM_URL} onClick={join} className="btn fixed bottom-4 left-4 right-4 z-40 md:hidden"><Send size={17}/> JOIN FREE ON TELEGRAM <ArrowUpRight size={17}/></a>
 </div>;
}