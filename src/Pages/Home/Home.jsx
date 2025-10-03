import React, { useContext, useState, useEffect } from 'react';
import './Home.css';
import { CoinContext } from '../../Context/CoinContext.jsx';
import { Link } from 'react-router-dom';


const Home = () => {
  const { allcoins, currency } = useContext(CoinContext);

  const [displayCoins, setDisplayCoins] = useState([]);
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true); 

  useEffect(() => {
    if (Array.isArray(allcoins)) {
      setDisplayCoins(allcoins);
      setLoading(false);
    }
  }, [allcoins]);


  const handleSearch = (e) => {
    e.preventDefault();
    const filtered = allcoins.filter((coin) =>
      coin.name.toLowerCase().includes(search.toLowerCase())
    );
    setDisplayCoins(filtered);
  };

  return (
    <div className='home'>
      <div className='hero'>
        <h1>Largest <br />Crypto Tracker</h1>
        <p>
          Welcome to the largest crypto tracker in the world. Sign up to learn
          more about crypto.
        </p>
        <form onSubmit={handleSearch}>

          <input type="text" placeholder="Search for Crypto" value={search}  onChange={(e) => setSearch(e.target.value)} list='coinlist' />

         <datalist id ="coinlist">
          {allcoins.map((item,index)=>(
            <option value = {item.name} key ={index}/>
          ))}
         </datalist>


          <button type="submit">Search</button>
        </form>
      </div>

      <div className='Crypto-table'>
        <div className='table-layout'>
          <p>#</p>
          <p>Coin</p>
          <p>Price</p>
          <p style={{ textAlign: 'center' }}>24h</p>
          <p className='market-cap'>Market Cap</p>
        </div>

        {loading ? (
          <p style={{ textAlign: 'center' }}>Loading coins...</p>
        ) : Array.isArray(displayCoins) && displayCoins.length > 0 ? (
          displayCoins.slice(0, 50).map((item) => (
            <Link to ={`/coin/${item.id}`}  className='table-layout coin' key={item.id}>
              <p>{item.market_cap_rank}</p>
              <div className='coin-info'>
                <img src={item.image} alt={item.name} />
                <p>{item.name + " - " + item.symbol}</p>
              </div>
              <p>
                {currency.symbol}
                {item.current_price.toLocaleString()}
              </p>
              <p className='item.price_change_percentage_24h' style={{ textAlign: 'center', color: item.price_change_percentage_24h >= 0 ? 'green' : 'red' }}>
                {item.price_change_percentage_24h?.toFixed(2)}%
              </p>
              <p className='market-cap'>
                {currency.symbol}
                {item.market_cap.toLocaleString()}
              </p>
            </Link>
          ))
        ) : (
          <p style={{ textAlign: 'center' }}>No coins found.</p>
        )}
      </div>
    </div>
  );
};

export default Home;
