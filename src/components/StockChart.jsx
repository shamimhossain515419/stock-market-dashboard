'use client';

import { useEffect, useRef, useState } from 'react';
import { createChart, ColorType } from 'lightweight-charts';

export default function StockChart({ data, height = 400 }) {
  const chartContainerRef = useRef(null);
  const chartRef = useRef(null);
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  // Function to convert date format
  const convertToChartDate = (dateString) => {
    try {
      // Input: "mm/dd/yyyy" or "dd/mm/yyyy"
      // Output: "yyyy-mm-dd"
      
      // Check format first
      if (dateString.includes('/')) {
        const parts = dateString.split('/');
        if (parts.length === 3) {
          // Determine if it's mm/dd/yyyy or dd/mm/yyyy
          let day, month, year;
          
          // If first part > 12, it's probably dd/mm/yyyy
          if (parseInt(parts[0]) > 12) {
            // dd/mm/yyyy
            day = parts[0].padStart(2, '0');
            month = parts[1].padStart(2, '0');
            year = parts[2];
          } else {
            // mm/dd/yyyy
            month = parts[0].padStart(2, '0');
            day = parts[1].padStart(2, '0');
            year = parts[2];
          }
          
          // Ensure year is 4 digits
          if (year.length === 2) {
            year = '20' + year;
          }
          
          return `${year}-${month}-${day}`;
        }
      }
      
      // If already in yyyy-mm-dd format or different format, return as is
      return dateString;
    } catch (error) {
      console.error('Error converting date:', error);
      return dateString;
    }
  };

  useEffect(() => {
    if (!isClient || !chartContainerRef.current || data.length === 0) return;

    // Cleanup previous chart
    if (chartRef.current) {
      try {
        chartRef.current.remove();
      } catch (error) {
        console.error('Error removing chart:', error);
      }
    }

    try {
      const chart = createChart(chartContainerRef.current, {
        layout: {
          background: { type: ColorType.Solid, color: 'white' },
          textColor: '#333',
        },
        grid: {
          vertLines: { color: '#f0f0f0' },
          horzLines: { color: '#f0f0f0' },
        },
        width: chartContainerRef.current.clientWidth,
        height: height,
      });

      chartRef.current = chart;

      // Check if candlestickSeries method exists
      if (typeof chart.addCandlestickSeries === 'function') {
        const candlestickSeries = chart.addCandlestickSeries({
          upColor: '#26a69a',
          downColor: '#ef5350',
          borderVisible: false,
          wickUpColor: '#26a69a',
          wickDownColor: '#ef5350',
        });

        // Prepare data for chart WITH CORRECT DATE FORMAT
        const chartData = data.map(item => ({
          time: convertToChartDate(item.time),
          open: item.open,
          high: item.high,
          low: item.low,
          close: item.close,
        }));

        candlestickSeries.setData(chartData);

        // Try to add volume series
        if (typeof chart.addHistogramSeries === 'function') {
          const volumeSeries = chart.addHistogramSeries({
            color: '#26a69a',
            priceFormat: {
              type: 'volume',
            },
            priceScaleId: '',
            scaleMargins: {
              top: 0.8,
              bottom: 0,
            },
          });

          const volumeData = data.map(item => ({
            time: convertToChartDate(item.time),
            value: item.volume,
            color: item.close >= item.open ? '#26a69a' : '#ef5350',
          }));

          volumeSeries.setData(volumeData);
        }
      } else {
        // Fallback to line series if candlestick not available
        console.warn('Candlestick series not available, using line series');
        const lineSeries = chart.addLineSeries({
          color: '#2962FF',
          lineWidth: 2,
        });

        const lineData = data.map(item => ({
          time: convertToChartDate(item.time),
          value: item.close,
        }));

        lineSeries.setData(lineData);
      }

      // Time scale configuration
      chart.timeScale().fitContent();

      // Handle resize
      const handleResize = () => {
        if (chartContainerRef.current && chartRef.current) {
          chartRef.current.applyOptions({ 
            width: chartContainerRef.current.clientWidth 
          });
        }
      };

      window.addEventListener('resize', handleResize);

      return () => {
        window.removeEventListener('resize', handleResize);
        if (chartRef.current) {
          try {
            chartRef.current.remove();
          } catch (error) {
            console.error('Error cleaning up chart:', error);
          }
        }
      };
    } catch (error) {
      console.error('Error creating chart:', error);
      console.error('Data that caused error:', data.slice(0, 3));
    }
  }, [data, height, isClient]);

  // If no data, show loading/empty state
  if (!isClient) {
    return (
      <div className="w-full flex items-center justify-center h-64 bg-gray-50 rounded-lg">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="w-full">
      <div ref={chartContainerRef} className="w-full" />
      {data.length === 0 && (
        <div className="flex items-center justify-center h-64 bg-gray-50 rounded-lg">
          <div className="text-center">
            <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mb-4"></div>
            <p className="text-gray-500">Loading chart data...</p>
          </div>
        </div>
      )}
    </div>
  );
}