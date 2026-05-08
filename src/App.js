import './index.css';
import './App.css';

export default function ReversaAgeHomepage() {
  return (
    <div>

      {/* HERO SECTION */}
      <section style={{position:'relative', minHeight:'100vh', background:'#F8F6F1', padding:'8rem 6rem', overflow:'hidden'}}>
        <div style={{position:'relative', zIndex:10, maxWidth:'900px'}}>
          <p style={{textTransform:'uppercase', letterSpacing:'0.4em', fontSize:'11px', color:'#888', marginBottom:'24px'}}>
            Reversa Age™
          </p>
          <h1 style={{fontSize:'80px', fontWeight:'300', lineHeight:'0.95', letterSpacing:'-0.02em'}}>
            Built For <br /> Better Years.
          </h1>
          <p style={{marginTop:'40px', fontSize:'18px', color:'#555', maxWidth:'480px', lineHeight:'1.7', fontWeight:'300'}}>
            Premium longevity supplements designed to support cellular energy,
            healthy aging, and long-term vitality.
          </p>
          <div style={{marginTop:'48px', display:'flex', gap:'16px'}}>
            <button style={{background:'#111', color:'#fff', padding:'16px 32px', borderRadius:'999px', fontSize:'12px', letterSpacing:'0.15em', textTransform:'uppercase', border:'none', cursor:'pointer'}}>
              Explore Collection
            </button>
            <button style={{background:'transparent', color:'#111', padding:'16px 32px', borderRadius:'999px', fontSize:'12px', letterSpacing:'0.15em', textTransform:'uppercase', border:'1.5px solid #111', cursor:'pointer'}}>
              Learn More
            </button>
          </div>
        </div>
        <div style={{position:'absolute', right:'40px', bottom:'0'}}>
          <img
            src="https://images.unsplash.com/photo-1584017911766-d451b3d0e843?q=80&w=1200&auto=format&fit=crop"
            alt="Reversa Age"
            style={{width:'480px', objectFit:'contain'}}
          />
        </div>
      </section>

      {/* TRUST BAR */}
      <section style={{borderTop:'1px solid #ddd', borderBottom:'1px solid #ddd', padding:'24px 96px', background:'#F5F3EF'}}>
        <div style={{display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:'24px', textAlign:'center', fontSize:'11px', letterSpacing:'0.2em', textTransform:'uppercase', color:'#666'}}>
          <div>Science Backed</div>
          <div>Premium Ingredients</div>
          <div>Minimal Formulations</div>
          <div>Built For Longevity</div>
        </div>
      </section>

      {/* PRODUCT SECTION */}
      <section style={{padding:'8rem 6rem', background:'#fff'}}>
        <div style={{marginBottom:'80px'}}>
          <p style={{textTransform:'uppercase', letterSpacing:'0.3em', fontSize:'11px', color:'#888', marginBottom:'16px'}}>
            Core Collection
          </p>
          <h2 style={{fontSize:'60px', fontWeight:'300', lineHeight:'1.05', maxWidth:'640px'}}>
            Three products. <br /> One longevity philosophy.
          </h2>
        </div>
        <div style={{display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:'32px'}}>
          {[
            {
              title: 'NAD+',
              subtitle: 'Cellular Energy™',
              image: 'https://images.unsplash.com/photo-1625772452859-1c03d5bf1137?q=80&w=1200&auto=format&fit=crop',
            },
            {
              title: 'RESVERATROL',
              subtitle: 'Cellular Longevity™',
              image: 'https://images.unsplash.com/photo-1607619056574-7b8d3ee536b2?q=80&w=1200&auto=format&fit=crop',
            },
            {
              title: 'OMEGA 3',
              subtitle: 'Heart. Brain. Longevity™',
              image: 'https://images.unsplash.com/photo-1585435557343-3b092031d4f7?q=80&w=1200&auto=format&fit=crop',
            },
          ].map((item, index) => (
            <div key={index} style={{background:'#F8F6F1', borderRadius:'40px', padding:'28px'}}>
              <div style={{borderRadius:'30px', overflow:'hidden', background:'#EFEAE2', marginBottom:'28px'}}>
                <img
                  src={item.image}
                  alt={item.title}
                  style={{width:'100%', height:'380px', objectFit:'cover'}}
                />
              </div>
              <h3 style={{fontSize:'28px', fontWeight:'300', letterSpacing:'-0.01em'}}>
                {item.title}
              </h3>
              <p style={{marginTop:'8px', color:'#888', textTransform:'uppercase', letterSpacing:'0.2em', fontSize:'11px'}}>
                {item.subtitle}
              </p>
              <button style={{marginTop:'24px', fontSize:'11px', textTransform:'uppercase', letterSpacing:'0.2em', borderBottom:'1px solid #111', paddingBottom:'3px', background:'none', border:'none', cursor:'pointer', color:'#111'}}>
                View Product
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* CINEMATIC SECTION */}
      <section style={{padding:'10rem 6rem', background:'#111', color:'#fff', position:'relative', overflow:'hidden'}}>
        <div style={{position:'relative', zIndex:10, maxWidth:'700px'}}>
          <p style={{textTransform:'uppercase', letterSpacing:'0.3em', fontSize:'11px', color:'#555', marginBottom:'24px'}}>
            The Philosophy
          </p>
          <h2 style={{fontSize:'64px', fontWeight:'300', lineHeight:'1.05'}}>
            Aging is inevitable. <br /> Decline is not.
          </h2>
          <p style={{marginTop:'40px', fontSize:'19px', color:'#aaa', lineHeight:'1.75', maxWidth:'560px', fontWeight:'300'}}>
            Reversa Age combines premium ingredients, minimal formulations,
            and longevity-first thinking to help support energy, resilience,
            and long-term health optimization.
          </p>
        </div>
      </section>

      {/* INGREDIENTS */}
      <section style={{padding:'8rem 6rem', background:'#F8F6F1'}}>
        <div style={{display:'grid', gridTemplateColumns:'1fr 1fr', gap:'80px', alignItems:'center'}}>
          <div>
            <p style={{textTransform:'uppercase', letterSpacing:'0.3em', fontSize:'11px', color:'#888', marginBottom:'16px'}}>
              Ingredient Quality
            </p>
            <h2 style={{fontSize:'52px', fontWeight:'300', lineHeight:'1.1', marginBottom:'24px'}}>
              Precision formulations.
            </h2>
            <p style={{fontSize:'16px', color:'#555', lineHeight:'1.75'}}>
              Every ingredient is selected for purity, bioavailability, and
              scientific relevance. No unnecessary fillers. No trend-based formulations.
            </p>
          </div>
          <div style={{background:'#fff', borderRadius:'40px', padding:'48px'}}>
            {[
              'Trans-Resveratrol',
              'High Purity NAD+',
              'Triple Strength Omega 3',
              'Bioavailable Nutrients',
            ].map((item, index) => (
              <div key={index} style={{display:'flex', justifyContent:'space-between', alignItems:'center', borderBottom:'1px solid #eee', paddingBottom:'24px', marginBottom:'24px'}}>
                <span style={{fontSize:'19px', fontWeight:'300'}}>{item}</span>
                <span style={{fontSize:'10px', textTransform:'uppercase', letterSpacing:'0.3em', color:'#aaa'}}>Premium</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      <section style={{padding:'10rem 6rem', background:'#ECE7DF', textAlign:'center'}}>
        <p style={{textTransform:'uppercase', letterSpacing:'0.3em', fontSize:'11px', color:'#888', marginBottom:'32px'}}>
          Trusted By High Performers
        </p>
        <blockquote style={{fontSize:'44px', fontWeight:'300', lineHeight:'1.2', maxWidth:'820px', margin:'0 auto'}}>
          "The most premium longevity brand I've experienced from India."
        </blockquote>
        <p style={{marginTop:'32px', color:'#888', textTransform:'uppercase', letterSpacing:'0.2em', fontSize:'12px'}}>
          Verified Customer
        </p>
      </section>

      {/* FINAL CTA */}
      <section style={{padding:'10rem 6rem', background:'#111', color:'#fff', textAlign:'center'}}>
        <p style={{textTransform:'uppercase', letterSpacing:'0.3em', fontSize:'11px', color:'#444', marginBottom:'20px'}}>
          Reversa Age™
        </p>
        <h2 style={{fontSize:'64px', fontWeight:'300', lineHeight:'1.05', maxWidth:'700px', margin:'0 auto', marginBottom:'56px'}}>
          Built For Better Years.
        </h2>
        <button style={{background:'#fff', color:'#111', padding:'20px 44px', borderRadius:'999px', fontSize:'11px', letterSpacing:'0.22em', textTransform:'uppercase', border:'none', cursor:'pointer'}}>
          Shop The Collection
        </button>
      </section>

    </div>
  );
}