import React, { useContext, useState, useEffect } from 'react';
import './Coin.css';
import { useParams } from 'react-router-dom';
import { CoinContext } from '../../Context/CoinContext.jsx';
import Linechart from '../../Components/Linechart.jsx';

const Coin = () => {
  const { coinId } = useParams();
  const [coinData, setCoinData] = useState(null);  
  const [loading, setLoading] = useState(true);    
  const [historicalData, setHistoricalData] = useState(null); // ✅ FIXED: Initialize properly
  const { currency } = useContext(CoinContext);

  // ✅ Fetch coin details
  const fetchCoinData = async () => {
    const url = `https://api.coingecko.com/api/v3/coins/${coinId}`;
    const options = {
      method: 'GET',
      headers: {
        'x-cg-demo-api-key': 'CG-szCPHPgBaJFy3Yz4iDZhBReB'
      }
    };

    try {
      const response = await fetch(url, options);
      const data = await response.json();
      setCoinData(data);        
      setLoading(false);        
      console.log("Coin Data:", data);
    } catch (error) {
      console.error('Error fetching coin data:', error);
      setLoading(false);
    }
  };

  // ✅ Fetch historical data (last 30 days for example)
  const fetchHistoricalData = async () => {
    const url = `https://api.coingecko.com/api/v3/coins/${coinId}/market_chart?vs_currency=${currency.name.toLowerCase()}&days=10 &interval=daily`;


    try {
      const response = await fetch(url);
      const data = await response.json();

      console.log("Historical Data:", data);
      setHistoricalData(data); // ✅ FIXED: Set the data
    } catch (error) {
      console.error("Error fetching historical data:", error);
    }
  };

  useEffect(() => {
    setLoading(true);
    fetchCoinData();
    fetchHistoricalData(); // ✅ Fetch correct market chart data
  }, [coinId, currency]);

  if (loading || !coinData) {
    return (
      <div className="Spinner">
        <div className="Spin"></div>
      </div>
    );
  }

  return (
    <div className='coin'>
      <div className='coin-name'>
        <img src={coinData.image.large} alt={coinData.name} />
        <p><b>{coinData.name} ({coinData.symbol.toUpperCase()})</b></p>
      </div>

      <div className='coin-chart'>
        <Linechart historicalData={historicalData} /> {/* ✅ FIXED: Now gets valid data */}
      </div>

       

    <div className="Coin-info">
  <ul>
    <li>Crypto Market Rank</li>
    <li>{coinData.market_cap_rank}</li>
  </ul>

  <ul>
    <li>Current Price</li>
    <li>
      {currency.symbol}
      {coinData.market_data.current_price[currency.name]
        .toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
    </li>
  </ul>

  <ul>
    <li>Market Cap</li>
    <li>
      {currency.symbol}
      {coinData.market_data.market_cap[currency.name]
        .toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
    </li>
  </ul>

 <ul>
    <li>24 Hour High</li> 
    <li>
      {currency.symbol}
      {coinData.market_data.high_24h[currency.name]
        .toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
    </li>
  </ul>

  <ul>
    <li>24 Hour Low</li>
    <li>
      {currency.symbol}
      {coinData.market_data.low_24h[currency.name]
        .toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
    </li>
  </ul>

</div>



    </div>
  );
};

export default Coin;
