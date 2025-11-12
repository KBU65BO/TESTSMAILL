export default function MapEmbed({lat, lng}){
  const src = `https://www.google.com/maps?q=${lat},${lng}&hl=en&z=16&output=embed`
  return <iframe className="map" title="map" loading="lazy" src={src}></iframe>
}
