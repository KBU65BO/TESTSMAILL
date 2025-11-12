import { priceCategories } from '../data/site.js'

export default function PriceTable(){
  return (
    <div className="stack">
      {priceCategories.map((cat, i)=>(
        <div key={i} className="card">
          <div style={{display:'flex', alignItems:'center', justifyContent:'space-between', gap:12}}>
            <h3 style={{margin:0}}>{cat.title}</h3>
            {cat.note ? <span className="small">{cat.note}</span> : null}
          </div>
          <div style={{overflowX:'auto', marginTop:12}}>
            <table className="table">
              <thead>
                <tr>
                  <th>Service</th>
                  <th>Price (THB)</th>
                  <th>Unit</th>
                </tr>
              </thead>
              <tbody>
                {cat.items.map((p, idx)=>(
                  <tr key={idx}>
                    <td>{p.name}</td>
                    <td>{p.price}</td>
                    <td>{p.unit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ))}
      <div className="small">
        *Prices referenced from the original clinic website and may vary after chairside examination.
      </div>
    </div>
  )
}
