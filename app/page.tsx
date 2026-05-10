'use client'

import { useEffect, useRef, useState } from 'react'

const testimonials = [
  { initials:'AK', name:'Arjun Kapoor', detail:'Mumbai · BMW 3 Series', quote:'Midnight Drift smells like a luxury sedan that costs ten times more than mine. My car actually smells like a place I want to be.' },
  { initials:'SR', name:'Shreya Rao', detail:'Bangalore · Mercedes C-Class', quote:"Tokyo Rain is pure poetry. It doesn't just smell good — it changes how you feel about the drive." },
  { initials:'VN', name:'Varun Nair', detail:'Delhi · Audi A4', quote:"Finally a car fragrance that doesn't scream petrol station. Desert Oud is deep, complex, and lasts weeks." },
]

export default function HomePage() {
  const [scents] = useState([
    { _id:'1', number:'01', name:'Midnight Drift', notes:'Vetiver, smoked cedar, dark musk', price:1290, tagColorHex:'#1a1918' },
    { _id:'2', number:'02', name:'Vanilla Noir', notes:'Tonka bean, dark vanilla, amber resin', price:1290, tagColorHex:'#211a15' },
    { _id:'3', number:'03', name:'Coastal Air', notes:'Sea salt, white cedar, driftwood', price:1290, tagColorHex:'#12181e' },
    { _id:'4', number:'04', name:'Tokyo Rain', notes:'Petrichor, green tea, hinoki wood', price:1290, tagColorHex:'#16181a' },
    { _id:'5', number:'05', name:'Desert Oud', notes:'Aged oud, saffron, sandalwood', price:1290, tagColorHex:'#1e1610' },
  ])
  const revealRefs = useRef<HTMLDivElement[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible') }),
      { threshold: 0.1 }
    )
    revealRefs.current.forEach(el => el && observer.observe(el))
    return () => observer.disconnect()
  }, [])

  const r = (i: number) => (el: HTMLDivElement | null) => { if (el) revealRefs.current[i] = el }

  return (
    <>
      <style>{`
        *,*::before,*::after{margin:0;padding:0;box-sizing:border-box}
        :root{--black:#0a0a0a;--dark:#1a1918;--silver:#c8c4bc;--ivory:#f5f2ec;--gold:#b8a98a}
        body{background:var(--black);color:var(--ivory);font-family:'Helvetica Neue',Arial,sans-serif;font-weight:300;overflow-x:hidden}
        .reveal{opacity:0;transform:translateY(30px);transition:opacity .8s,transform .8s}
        .reveal.visible{opacity:1;transform:none}
        .float-tag{animation:float 6s ease-in-out infinite}
        @keyframes float{0%,100%{transform:translateY(-50%) rotate(-2deg)}50%{transform:translateY(calc(-50% - 20px)) rotate(1deg)}}
        @keyframes marquee{from{transform:translateX(0)}to{transform:translateX(-50%)}}
        .serif{font-family:Georgia,'Times New Roman',serif}
      `}</style>

      <nav style={{position:'fixed',top:0,left:0,right:0,zIndex:100,display:'flex',alignItems:'center',justifyContent:'space-between',padding:'28px 60px',background:'linear-gradient(to bottom,rgba(10,10,10,.9),transparent)'}}>
        <span className="serif" style={{fontWeight:300,fontSize:22,letterSpacing:'0.25em',textTransform:'uppercase'}}>
          Airvana<span style={{color:'var(--gold)'}}>.</span>
        </span>
        <div style={{display:'flex',gap:40}}>
          {['Collection','Our Story','Monthly Drops'].map(l => (
            <a key={l} href="#" style={{fontSize:11,letterSpacing:'0.18em',textTransform:'uppercase',color:'var(--silver)',textDecoration:'none'}}>{l}</a>
          ))}
        </div>
        <a href="#collection" style={{fontSize:11,letterSpacing:'0.18em',textTransform:'uppercase',background:'var(--ivory)',color:'var(--black)',padding:'10px 24px',textDecoration:'none'}}>Shop Now</a>
      </nav>

      <section style={{minHeight:'100vh',display:'flex',flexDirection:'column',justifyContent:'flex-end',padding:'0 60px 80px',position:'relative',overflow:'hidden'}}>
        <div style={{position:'absolute',inset:0,background:'linear-gradient(160deg,#0d0c0b,#0a0a0a 40%,#111110)'}}/>
        <div style={{position:'absolute',inset:0,backgroundImage:'linear-gradient(rgba(200,196,188,.03) 1px,transparent 1px),linear-gradient(90deg,rgba(200,196,188,.03) 1px,transparent 1px)',backgroundSize:'80px 80px'}}/>
        <div className="float-tag" style={{position:'absolute',right:'12%',top:'50%'}}>
          <svg width="160" height="300" viewBox="0 0 160 300" xmlns="http://www.w3.org/2000/svg" style={{filter:'drop-shadow(0 40px 80px rgba(0,0,0,.8))'}}>
            <defs><linearGradient id="tg" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stopColor="#2c2b29"/><stop offset="100%" stopColor="#111110"/></linearGradient></defs>
            <path d="M80 0 Q78 20 80 40" stroke="#9a8c74" strokeWidth="1.5" fill="none"/>
            <circle cx="80" cy="42" r="5" fill="#2c2b29" stroke="#b8a98a" strokeWidth="1"/>
            <circle cx="80" cy="42" r="2" fill="#b8a98a"/>
            <rect x="10" y="50" width="140" height="200" rx="10" fill="url(#tg)" stroke="rgba(184,169,138,.25)" strokeWidth="1"/>
            <text x="80" y="105" textAnchor="middle" fontFamily="Georgia,serif" fontSize="9" fill="#b8a98a" letterSpacing="4">AIRVANA</text>
            <text x="80" y="148" textAnchor="middle" fontFamily="Georgia,serif" fontSize="19" fill="#f5f2ec" fontStyle="italic">Midnight</text>
            <text x="80" y="170" textAnchor="middle" fontFamily="Georgia,serif" fontSize="19" fill="#f5f2ec" fontStyle="italic">Drift</text>
            <line x1="50" y1="185" x2="110" y2="185" stroke="rgba(184,169,138,.3)" strokeWidth=".5"/>
            <text x="80" y="200" textAnchor="middle" fontFamily="Helvetica Neue,sans-serif" fontSize="8" fill="#888780" letterSpacing="2">VETIVER · CEDAR · MUSK</text>
          </svg>
        </div>
        <div style={{position:'relative',zIndex:2,maxWidth:700}}>
          <div style={{fontSize:10,letterSpacing:'0.3em',textTransform:'uppercase',color:'var(--gold)',display:'flex',alignItems:'center',gap:16,marginBottom:32}}>
            <span style={{display:'block',width:40,height:1,background:'var(--gold)'}}/>Premium Car Fragrance
          </div>
          <h1 className="serif" style={{fontSize:'clamp(52px,8vw,96px)',fontWeight:300,lineHeight:1,marginBottom:32}}>
            Drive in your<br/><em style={{color:'var(--gold)'}}>own atmosphere.</em>
          </h1>
          <p style={{fontSize:14,color:'var(--silver)',maxWidth:400,lineHeight:1.8,marginBottom:52}}>
            Handcrafted scent cards that transform every journey into a sensory ritual. Matte-finished, elegantly minimal.
          </p>
          <div style={{display:'flex',gap:20}}>
            <a href="#collection" style={{fontSize:11,letterSpacing:'0.2em',textTransform:'uppercase',background:'var(--ivory)',color:'var(--black)',padding:'16px 40px',textDecoration:'none'}}>Explore Collection</a>
            <a href="#drops" style={{fontSize:11,letterSpacing:'0.2em',textTransform:'uppercase',color:'var(--silver)',padding:'16px 40px',border:'1px solid rgba(200,196,188,.2)',textDecoration:'none'}}>Monthly Drops</a>
          </div>
        </div>
      </section>

      <div style={{borderTop:'1px solid rgba(200,196,188,.1)',borderBottom:'1px solid rgba(200,196,188,.1)',padding:'20px 0',overflow:'hidden'}}>
        <div style={{display:'flex',animation:'marquee 20s linear infinite',whiteSpace:'nowrap'}}>
          {[...Array(2)].map((_,i) => (
            <div key={i} style={{display:'flex'}}>
              {['Midnight Drift','Vanilla Noir','Coastal Air','Tokyo Rain','Desert Oud','100% Natural Extracts','Crafted for the Drive','Premium Matte Finish'].map(t => (
                <span key={t} style={{fontSize:11,letterSpacing:'0.25em',textTransform:'uppercase',color:'var(--silver)',padding:'0 40px',display:'flex',alignItems:'center',gap:40}}>
                  {t}<span style={{width:4,height:4,borderRadius:'50%',background:'var(--gold)',display:'inline-block'}}/>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <section id="collection" style={{padding:'120px 60px',background:'#111110'}}>
        <div ref={r(0)} className="reveal" style={{marginBottom:64}}>
          <div style={{fontSize:10,letterSpacing:'0.3em',textTransform:'uppercase',color:'var(--gold)',marginBottom:20,display:'flex',alignItems:'center',gap:16}}>
            <span style={{width:24,height:1,background:'var(--gold)',display:'block'}}/>The Collection
          </div>
          <h2 className="serif" style={{fontSize:'clamp(36px,5vw,60px)',fontWeight:300,lineHeight:1.1}}>
            Five <em style={{color:'var(--gold)'}}>atmospheres.</em>
          </h2>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(5,1fr)',gap:16}}>
          {scents.map((s,i) => (
            <div key={s._id} ref={r(i+1)} className="reveal"
              style={{background:s.tagColorHex,border:'1px solid rgba(200,196,188,.08)',padding:'40px 28px 36px',cursor:'pointer',transition:'all .5s',aspectRatio:'0.65',display:'flex',flexDirection:'column',justifyContent:'flex-end'}}
              onMouseEnter={e=>{(e.currentTarget as HTMLDivElement).style.transform='translateY(-8px)'}}
              onMouseLeave={e=>{(e.currentTarget as HTMLDivElement).style.transform='none'}}
            >
              <div style={{fontSize:10,letterSpacing:'0.25em',color:'var(--gold)',textTransform:'uppercase',marginBottom:12}}>{s.number}</div>
              <h3 className="serif" style={{fontSize:22,fontWeight:400,color:'var(--ivory)',lineHeight:1.2,marginBottom:8}}>{s.name}</h3>
              <p style={{fontSize:11,color:'var(--silver)',marginBottom:20,lineHeight:1.6}}>{s.notes}</p>
              <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',fontSize:13,color:'var(--gold)'}}>
                <span>₹ {s.price?.toLocaleString('en-IN')}</span>
                <span style={{width:28,height:28,border:'1px solid rgba(184,169,138,.3)',display:'flex',alignItems:'center',justifyContent:'center'}}>+</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section style={{padding:'120px 60px',background:'#0a0a0a'}}>
        <div ref={r(7)} className="reveal" style={{marginBottom:64}}>
          <div style={{fontSize:10,letterSpacing:'0.3em',textTransform:'uppercase',color:'var(--gold)',marginBottom:20,display:'flex',alignItems:'center',gap:16}}>
            <span style={{width:24,height:1,background:'var(--gold)',display:'block'}}/>What People Say
          </div>
          <h2 className="serif" style={{fontSize:'clamp(36px,5vw,60px)',fontWeight:300}}>
            The drive, <em style={{color:'var(--gold)'}}>elevated.</em>
          </h2>
        </div>
        <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:2,background:'rgba(200,196,188,.06)'}}>
          {testimonials.map((t) => (
            <div key={t.name} style={{background:'#0a0a0a',padding:'52px 40px'}}>
              <div style={{display:'flex',gap:3,marginBottom:24}}>
                {[...Array(5)].map((_,j)=><div key={j} style={{width:10,height:10,background:'var(--gold)',clipPath:'polygon(50% 0%,61% 35%,98% 35%,68% 57%,79% 91%,50% 70%,21% 91%,32% 57%,2% 35%,39% 35%)'}}/>)}
              </div>
              <p className="serif" style={{fontSize:20,fontWeight:300,fontStyle:'italic',color:'var(--ivory)',lineHeight:1.6,marginBottom:32}}>&ldquo;{t.quote}&rdquo;</p>
              <div style={{display:'flex',alignItems:'center',gap:16}}>
                <div style={{width:40,height:40,borderRadius:'50%',background:'#2c2b29',display:'flex',alignItems:'center',justifyContent:'center',fontSize:13,color:'var(--gold)'}}>{t.initials}</div>
                <div>
                  <div style={{fontSize:12,color:'var(--ivory)'}}>{t.name}</div>
                  <div style={{fontSize:11,color:'var(--silver)',marginTop:2}}>{t.detail}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer style={{background:'#111110',borderTop:'1px solid rgba(200,196,188,.08)',padding:'60px 60px 40px'}}>
        <div style={{display:'flex',justifyContent:'space-between',alignItems:'center'}}>
          <span style={{fontSize:11,color:'rgba(200,196,188,.4)'}}>© 2024 Airvana Tags. All rights reserved.</span>
          <div style={{display:'flex',gap:24}}>
            {['Instagram','Pinterest','YouTube','Twitter'].map(s=>(
              <a key={s} href="#" style={{fontSize:10,letterSpacing:'0.2em',textTransform:'uppercase',color:'var(--silver)',textDecoration:'none'}}>{s}</a>
            ))}
          </div>
        </div>
      </footer>
    </>
  )
}