import { createClient } from 'next-sanity'

const client = createClient({
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID!,
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET!,
  apiVersion: '2024-01-01',
  useCdn: true,
})

export default async function ProductsPage() {
  const products = await client.fetch(`
    *[_type == "product"] | order(number asc) {
      _id, name, number, notes, price, tagColorHex
    }
  `)

  return (
    <div style={{background:'#0a0a0a',minHeight:'100vh',padding:'120px 60px'}}>
      <h1 style={{fontFamily:'Georgia,serif',fontSize:48,fontWeight:300,color:'#f5f2ec',marginBottom:48}}>
        All Products
      </h1>
      <div style={{display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:24}}>
        {products.map((p: any) => (
          <div key={p._id} style={{background:p.tagColorHex||'#1a1918',padding:32,border:'1px solid rgba(200,196,188,.1)'}}>
            <div style={{fontSize:10,letterSpacing:'0.2em',color:'#b8a98a',marginBottom:8}}>{p.number}</div>
            <h2 style={{fontFamily:'Georgia,serif',fontSize:24,fontWeight:300,color:'#f5f2ec',marginBottom:8}}>{p.name}</h2>
            <p style={{fontSize:12,color:'#c8c4bc',marginBottom:16}}>{p.notes}</p>
            <p style={{color:'#b8a98a'}}>₹ {p.price?.toLocaleString('en-IN')}</p>
          </div>
        ))}
      </div>
    </div>
  )
}