// import { createContext, useState, useEffect } from "react";

// // Create the context
// export const CoinContext = createContext();

// // Context provider component
// const CoinContextProvider = ({ children }) => {
//   const [allcoins, setAllcoins] = useState([]);
//   const [currency, setCurrency] = useState({
//     name: "USD",   // ❌ Issue 1: should be lowercase "usd"
//     symbol: "$"
//   });

//   // Fetch data from CoinGecko
//   const fetchAllCoins = async () => {
//     const url = `https://pro-api.coingecko.com/api/v3/coins/markets?vs_currency=${currency.name}&order=market_cap_desc&per_page=100&page=1&sparkline=false&price_change_percentage=24h`; // ❌ Issue 2: uppercase currency.name

//     const options = {
//       method: 'GET',
//       headers: { 'x-cg-pro-api-key': 'CG-szCPHPgBaJFy3Yz4iDZhBReB' }, // make sure your key is valid and active
//     };

//     try {
//       const response = await fetch(url, options);
//       const data = await response.json();

//       if (Array.isArray(data)) {   // ❌ Issue 3: No check if response.ok; should check response.ok before assuming valid data
//         setAllcoins(data);
//       } else {
//         console.error("Invalid API response format:", data);
//         setAllcoins([]); // fallback to empty array
//       }

//     } catch (error) {
//       console.error("Error fetching coins:", error);
//       setAllcoins([]); // fallback on error
//     }
//   };

//   // Fetch coins when currency changes
//   useEffect(() => {
//     fetchAllCoins();
//   }, [currency]);

//   const contextValue = {
//     allcoins,
//     currency,
//     setCurrency,
//   };

//   return (
//     <CoinContext.Provider value={contextValue}>
//       {children}
//     </CoinContext.Provider>
//   );
// };

// export default CoinContextProvider;

import { createContext, useState, useEffect } from "react";

// Create context
export const CoinContext = createContext();

const CoinContextProvider = ({ children }) => {
  const [allcoins, setAllcoins] = useState([]);
  const [currency, setCurrency] = useState({
    name: "usd",  // lowercase for API
    symbol: "$",
  });

  const fetchAllCoins = async () => {
    // Free public CoinGecko API endpoint (no API key needed)
    const url = `https://api.coingecko.com/api/v3/coins/markets?vs_currency=${currency.name}&order=market_cap_desc&per_page=100&page=1&sparkline=false`;

    try {
      const response = await fetch(url);
      const data = await response.json();

      if (response.ok && Array.isArray(data)) {
        setAllcoins(data);
      } else {
        console.error("API error:", data);
        setAllcoins([]);
      }
    } catch (error) {
      console.error("Network error:", error);
      setAllcoins([]);
    }
  };

  useEffect(() => {
    fetchAllCoins();
  }, [currency]); // refetch when currency changes

  const contextValue = {
    allcoins,
    currency,
    setCurrency,
  };

  return (
    <CoinContext.Provider value={contextValue}>
      {children}
    </CoinContext.Provider>
  );
};

export default CoinContextProvider;
