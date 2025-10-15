import React, { useEffect, useState } from 'react';
import { FaSearchLocation } from "react-icons/fa";

const API_KEY = '8b168303a90bf68e6a4c69df072e3472'; 

export default function WeatherApp({ defaultCity = 'Delhi' }) {
  const [city, setCity] = useState(defaultCity);
  const [query, setQuery] = useState('');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetchByCity = async (cityName = "delhi") => {
    if (!cityName) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(
          cityName
        )}&appid=${API_KEY}&units=metric`
      );
      if (!res.ok) {
        const txt = await res.text();
        throw new Error(res.status + ' ' + txt);
      }
      const json = await res.json();
      setData(json);
      setCity(json.name || cityName);
    } catch (err) {
      setError(err.message || 'Failed to fetch');
      setData(null);
    } finally {
      setLoading(false);
    }
  };
console.log(data)

console.log(data);
  useEffect(() => {
    fetchByCity(city);

  }, []);

  useEffect(() => {
    
    const id = setInterval(() => {
      if (data && data.name) fetchByCity(data.name);
      else fetchByCity(city);
    }, 10 * 60 * 1000);
    return () => clearInterval(id);
  }, [data, city]);

  const handleUseMyLocation = () => {
         fetchByCity("delhi");
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const q = query.trim();
    if (!q) return setError('Please type a city name');
    fetchByCity(q);
    setQuery('');
  };

  const iconUrl = (icon) =>
    icon ? `https://openweathermap.org/img/wn/${icon}@2x.png` : '';

  return (
  <div   className='w-screen h-screen flex justify-center items-center relative align-middle text-white ' >
   <div className='absolute top-0 left-0 w-full h-full overflow-hidden -z-10'>
  <video autoPlay muted loop className='w-full h-full object-cover'>
    <source src="https://dm0qx8t0i9gc9.cloudfront.net/watermarks/video/r9E0QYuleiv25jmq9/videoblocks-the-flighting-above-the-picturesque-clouds_hzw1h6kagx__e111c1334d104f97d37ddc5e05de85ba__P360.mp4" type="video/mp4" />
  </video>
</div>

      <div style={styles.card} className='flex flex-col justify-between bg-transparent text-black'>
      <h2 className='text-center text-4xl font-bold mb-3' >Weather App</h2>

      <form onSubmit={handleSearch} style={styles.form}>
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter city"
          style={styles.input}
        />
        <button type="submit" style={styles.button} className='bg-green-500'><FaSearchLocation fontSize={25}/></button>
        <button type="button" onClick={handleUseMyLocation}  className='  border-[#252527] p-2 rounded-2xl'>
          Use my location
        </button>
      </form>

      {loading && <p style={styles.info}>Loading...</p>}
      {error && <p style={{ ...styles.info, color: '#e53e3e' }}>Error: {error}</p>}

      {data && !loading && (
        <div style={styles.result} className='text-2xl'>
          <div style={styles.header} className='text-2xl  border-[#252527] p-2'>
            <div >
              <div style={styles.city} className='text-4xl font-bold'>{data.name}, {data.sys?.country}</div>
              <div style={styles.desc} >{data.weather?.[0]?.description}</div>
            </div>
            {data.weather?.[0]?.icon && (
              <img src={iconUrl(data.weather[0].icon)} alt="icon" style={styles.icon} />
            )}
          </div>

          <div style={styles.metrics} className='  border-[#252527] p-2 flex justify-between'>
            <div style={styles.bigTemp}>{Math.round(data.main.temp)}°C</div>
            <div style={styles.smallGrid}>
              <div>Feels: {Math.round(data.main.feels_like)}°C</div>
              <div>Humidity: {data.main.humidity}%</div>
              <div>Wind: {data.wind.speed} m/s</div>
              <div>Pressure: {data.main.pressure} hPa</div>
            </div>
          </div>

          <div style={styles.meta}>
            <small>Last updated: {new Date(data.dt * 1000).toLocaleString()}</small>
          </div>
        </div>
      )}

      <div style={styles.footer}>
        <small style={{ opacity: 0.9 }}>Do not commit API key to public repositories.</small>
      </div>
    </div>
  </div>
  );
}

const styles = {
  main: {
    backgroundImage: 'url("https://dm0qx8t0i9gc9.cloudfront.net/watermarks/video/r9E0QYuleiv25jmq9/videoblocks-the-flighting-above-the-picturesque-clouds_hzw1h6kagx__e111c1334d104f97d37ddc5e05de85ba__P360.mp4")',
    backgroundSize: 'cover',       // optional, video ya image ko cover karne ke liye
    backgroundPosition: 'center',  // center alignment
    width: '100%',
    height: '100vh'
  },
  card: {
    maxWidth: 1000,
    width: '100%',
    height:"700px",
    padding: 18,
    borderRadius: 10,
    boxShadow: '0 6px 20px rgba(0,0,0,0.08)',
    fontFamily: 'Inter, Roboto, sans-serif'
  },
  title: { margin: 0, marginBottom: 12 },
  form: { display: 'flex', gap: 8, marginBottom: 12, alignItems: 'center' },
  input: { flex: 1, padding: '8px 10px', borderRadius: 8, border: '1px solid #ddd' },
  button: { padding: '8px 10px', borderRadius: 8, border: 'none', color: 'white', cursor: 'pointer' },
  buttonSecondary: { padding: '8px 10px', borderRadius: 8, border: '1px solid #ddd', background: 'white', cursor: 'pointer' },
  info: { margin: '8px 0' },
  result: { marginTop: 8 },
  header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
//   city: { fontSize: 18, fontWeight: 700 },
  desc: { textTransform: 'capitalize', color: '#4b5563' },
  icon: { width: 70, height: 70 },
  metrics: { display: 'flex', gap: 12, marginTop: 12, alignItems: 'center' },
  bigTemp: { fontSize: 40, fontWeight: 700 },
  smallGrid: { display: 'grid', gridTemplateColumns: 'repeat(2,1fr)', gap: 6, color: '#374151' },
  meta: { marginTop: 10, color: '#6b7280' },
  footer: { marginTop: 12, borderTop: '1px solid #f3f4f6', paddingTop: 8 }
};
