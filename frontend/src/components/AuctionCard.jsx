import React, { useState, useEffect, useRef } from 'react';
import { socket } from '../socket';

const AuctionCard = ({ item }) => {
    const [timeLeft, setTimeLeft] = useState(0);
    const [status, setStatus] = useState('neutral'); 
    
    const prevBidderRef = useRef(item.highestBidderId);

    useEffect(() => {
        const timer = setInterval(() => {
            const now = Date.now();
            const remaining = item.endTime - now;
            setTimeLeft(Math.max(0, remaining));
        }, 1000);
        return () => clearInterval(timer);
    }, [item.endTime]);

    useEffect(() => {
        if (prevBidderRef.current !== item.highestBidderId) {
            
            if (item.highestBidderId === socket.id) {
                setStatus('winning');
            } 
            else if (prevBidderRef.current === socket.id && item.highestBidderId !== socket.id) {
                setStatus('outbid');
            }

            prevBidderRef.current = item.highestBidderId;
        }
    }, [item.highestBidderId]);

    const handleBid = () => {
        const nextBid = item.currentBid + 10;
        socket.emit('BID_PLACED', { itemId: item.id, amount: nextBid });
    };

    const formatTime = (ms) => {
        const totalSeconds = Math.floor(ms / 1000);
        const m = Math.floor(totalSeconds / 60);
        const s = totalSeconds % 60;
        return `${m}:${s < 10 ? '0' : ''}${s}`;
    };

    let borderClass = "border-gray-100";
    if (status === 'winning') borderClass = "border-green-500 shadow-green-200/50";
    if (status === 'outbid') borderClass = "border-red-500 shadow-red-200/50";

    return (
        <div className={`relative flex flex-col justify-between p-6 bg-white rounded-xl shadow-lg transition-all duration-300 border-2 ${borderClass}`}>
            
            <div className="absolute top-4 right-4">
                {status === 'winning' && (
                    <span className="bg-green-100 text-green-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Winning</span>
                )}
                {status === 'outbid' && (
                    <span className="bg-red-100 text-red-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Outbid</span>
                )}
            </div>

            <div>
                <h3 className="text-xl font-bold text-gray-800">{item.title}</h3>
                <div className="mt-4 flex items-baseline">
                    
                    <span 
                        key={item.currentBid} 
                        className="text-3xl font-extrabold text-gray-900 animate-pop inline-block"
                    >
                        ${item.currentBid}
                    </span>
                    
                    <span className="ml-2 text-sm text-gray-500">current bid</span>
                </div>
                
                <div className="mt-2 flex items-center space-x-2 text-gray-600">
                    <span className={`font-mono font-medium ${timeLeft < 60000 ? 'text-red-600' : ''}`}>
                        {formatTime(timeLeft)}
                    </span>
                </div>
            </div>

            <button 
                onClick={handleBid}
                disabled={timeLeft === 0}
                className={`mt-6 w-full py-3 px-4 rounded-lg font-bold text-white shadow-md transition-all transform active:scale-95 
                    ${timeLeft === 0 ? 'bg-gray-400 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700'}`}
            >
                {timeLeft === 0 ? 'Auction Ended' : 'Bid +$10'}
            </button>
        </div>
    );
};

export default AuctionCard;