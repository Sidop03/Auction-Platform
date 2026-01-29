// Mock Data - Reset on server restart
const now = Date.now();
const items = [
    { 
        id: 1, 
        title: "Vintage Camera", 
        startPrice: 50, 
        currentBid: 50, 
        endTime: now + 300000, // 5 mins from now
        highestBidderId: null 
    },
    { 
        id: 2, 
        title: "Mechanical Keyboard", 
        startPrice: 100, 
        currentBid: 100, 
        endTime: now + 600000, // 10 mins
        highestBidderId: null 
    }
];

module.exports = items;