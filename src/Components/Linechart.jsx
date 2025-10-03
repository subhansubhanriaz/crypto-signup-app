import React, { useState, useEffect } from 'react';
import Chart from 'react-google-charts';

const Linechart = ({ historicalData }) => {
  const [data, setData] = useState([["Date", "Price"]]);

  useEffect(() => {
    // Debug: print what historicalData is
    console.log("Linechart received historicalData:", historicalData);

    if (historicalData && Array.isArray(historicalData.prices)) {
      const chartData = [["Date", "Price"]];

      historicalData.prices.forEach(item => {
        const timestamp = item[0];
        const price = item[1];
        const date = new Date(timestamp).toLocaleDateString();

        chartData.push([date, price]);
      });

      setData(chartData);
    } else {
      // If no valid prices, keep default or clear
      console.error("historicalData.prices is undefined or not an array", historicalData);
      setData([["Date", "Price"]]);
    }
  }, [historicalData]);

  return (
    <Chart
      chartType="LineChart"
      width="100%"
      height="400px"
      data={data}
      legendToggle
    />
  );
};

export default Linechart;
