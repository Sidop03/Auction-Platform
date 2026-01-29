import React, { useEffect, useState } from 'react';
import { socket } from './socket';
import AuctionCard from './components/AuctionCard';

function App() {
  const [items, setItems] = useState([]);
  const [connected, setConnected] = useState(false);
  const URL = import.meta.env.VITE_API_URL;
  useEffect(() => {
    fetch(`${URL}/items`)
      .then(res => res.json())
      .then(data => setItems(data))
      .catch(err => console.error("API Error:", err));

    socket.on('connect', () => setConnected(true));
    socket.on('disconnect', () => setConnected(false));

    socket.on('UPDATE_BID', (updatedItem) => {
      setItems(prevItems => 
        prevItems.map(item => item.id === updatedItem.id ? updatedItem : item)
      );
    });

    return () => {
      socket.off('connect');
      socket.off('disconnect');
      socket.off('UPDATE_BID');
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50 text-gray-900 font-sans">
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-indigo-600 tracking-tight">
            ⚡ LiveBid
          </h1>
          <div className="flex items-center space-x-2">
            <span className={`h-3 w-3 rounded-full ${connected ? 'bg-green-500' : 'bg-red-500'}`}></span>
            <span className="text-sm text-gray-500 font-medium">
              {connected ? 'Live' : 'Connecting...'}
            </span>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="mb-8">
          <h2 className="text-3xl font-extrabold text-gray-900">Live Auctions</h2>
          <p className="mt-2 text-gray-600">Place your bids before the timer runs out!</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map(item => (
            <AuctionCard key={item.id} item={item} />
          ))}
        </div>

        {items.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            Loading auctions...
          </div>
        )}
      </main>
    </div>
  );
}

export default App;