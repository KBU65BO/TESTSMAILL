export default function TestimonialsGrid(){
  const items = [
    { id:1, name:'Extreme Makeover (video)', note:'Sample showcase' },
    { id:2, name:'Veneer Makeover (video)', note:'Real case' },
    { id:3, name:'Teeth Whitening (before/after)', note:'Sample gallery' },
  ]
  return (
    <div className="grid cols-3">
      {items.map(item => (
        <div key={item.id} className="card">
          <div style={{height:160, borderRadius:12, background:'linear-gradient(135deg, #eff6ff, #e0f2fe)'}} />
          <div style={{marginTop:10, fontWeight:600}}>{item.name}</div>
          <div className="small">{item.note}</div>
        </div>
      ))}
    </div>
  )
}
