const items = require('../utils/itemsStore');

// Simple Mutex Map to lock items during processing
const locks = new Map();

const handleBid = (itemId, bidAmount, bidderId) => {
    return new Promise((resolve, reject) => {
        // 1. Check if item is locked (Concurrency Handling)
        if (locks.get(itemId)) {
            return reject(new Error("System busy, please retry"));
        }

        // 2. Lock the item
        locks.set(itemId, true);

        try {
            const item = items.find(i => i.id === itemId);
            if (!item) throw new Error("Item not found");

            const now = Date.now();
            if (now > item.endTime) throw new Error("Auction ended");

            // 3. Race Condition Check: Is the new bid actually higher?
            if (bidAmount <= item.currentBid) {
                throw new Error("Outbid: A higher bid already exists!");
            }

            // 4. Update State
            item.currentBid = bidAmount;
            item.highestBidderId = bidderId; // Used for "Winning" badge
            
            // 5. Simulate DB latency (optional, proves the lock works)
            // await new Promise(r => setTimeout(r, 50)); 

            resolve(item);
        } catch (e) {
            reject(e);
        } finally {
            // 6. Unlock
            locks.set(itemId, false);
        }
    });
};

module.exports = { handleBid };