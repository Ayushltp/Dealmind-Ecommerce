/**
 * Pure JavaScript Negotiation Logic
 * Persona: Indian Seller (Friendly, Hinglish, Smart)
 * Max Discount: 30%
 */

const MESSAGES = {
    invalid: [
        "Arre bhai, price toh batao? Aise kaise chalega? 😂",
        "Bina price ke kaise deal karein? Kuch toh bolo sir!",
        "Arey sir, daam toh lagao, sharmao mat! 😉"
    ],
    lowBall: [
        "Bhai mazak kar rahe ho kya? Itne mein toh cost bhi nahi niklega! Thoda serious offer do. 🙏",
        "Itna kam? Arre sir, dukaan band karwaoge kya? 😂",
        "Na bhai na, itne mein toh main khud khareed loon! Thoda badhao."
    ],
    rejectLow: (price) => [
        `Sir, itna kam toh nahi ho payega. Market tight hai. Main aapke liye ₹${price} kar sakta hoon. Isse kam nahi boss.`,
        `Dekho sir, nuksaan ho jayega mera. Last ₹${price} laga dunga, bas aapke liye.`,
        `Itna neeche nahi ja sakta bhai. ₹${price} final samjho.`
    ],
    deal: (price) => [
        `Deal Done! 🎉 Final Price: ₹${price}. Sahi deal mili hai aapko!`,
        `Mubaarak ho! ₹${price} mein deal pakki. Le jao! 🤝`,
        `Chalo done karte hain ₹${price} mein. Aap bhi khush, main bhi khush!`
    ],
    closeDeal: (price) => [
        `Chalo thik hai, aapke liye final ₹${price}. Deal pakki? 🤝`,
        `Arey maan jao ab, ₹${price} mein le jao. Best offer hai!`,
        `Bas sir, ₹${price} lock kar dete hain. Kya bolte ho?`
    ],
    finalPrice: (price) => [
        `Bhai, ye mera last price hai ₹${price}. Isse ek rupya kam nahi hoga. Lena hai toh bolo?`,
        `Isse neeche toh ghar se dena padega. ₹${price} final hai.`,
        `Dekho last ₹${price} hai. Isse kam possible nahi hai.`
    ],
    counterOffer: (price) => [
        `Thoda aap badhao, thoda main kam karta hoon. ₹${price} final rakhte hain. Kya bolte ho?`, // Kept one but added variety below
        `Dekho, beech ka raasta nikaalte hain. ₹${price} kaisa rahega?`,
        `Chalo na aapki na meri, ₹${price} mein done karte hain.`,
        `Sir ji, ₹${price} laga deta hoon. Isse badhiya rate pure market mein nahi milega!`,
        `Aisa karte hain, ₹${price} final karte hain. Ab haan bol do! 😉`
    ]
};

const getRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

export const processNegotiation = (product, userOffer, history) => {
    const originalPrice = product.price;
    const minPrice = Math.floor(originalPrice * 0.70); // Max 30% discount
    const lastBotMessage = history.filter(msg => msg.role === 'bot').pop();
    const lastOffer = lastBotMessage?.offer || originalPrice;

    // 1. Handle Invalid/Low Offers
    if (!userOffer || isNaN(userOffer)) {
        return {
            text: getRandom(MESSAGES.invalid),
            offer: lastOffer,
            status: 'ongoing'
        };
    }

    if (userOffer <= originalPrice * 0.4) {
        return {
            text: getRandom(MESSAGES.lowBall),
            offer: lastOffer,
            status: 'ongoing'
        };
    }

    if (userOffer < minPrice) {
        // If offer is below min price, gently reject and lower slightly from last offer
        const newCounter = Math.max(minPrice, Math.floor(lastOffer * 0.95));
        return {
            text: getRandom(MESSAGES.rejectLow(newCounter)),
            offer: newCounter,
            status: 'ongoing'
        };
    }

    // 2. Handle Valid Offers (within 30% range)

    // If user accepts our last offer (or offers more/equal)
    if (userOffer >= lastOffer) {
        return {
            text: getRandom(MESSAGES.deal(userOffer)),
            offer: userOffer,
            status: 'accepted',
            finalPrice: userOffer
        };
    }

    // If user offers something between minPrice and lastOffer
    // Strategy: Meet them halfway, but don't go to minPrice immediately
    const gap = lastOffer - userOffer;

    if (gap < originalPrice * 0.05) {
        // Very close, just accept it
        return {
            text: getRandom(MESSAGES.closeDeal(userOffer)),
            offer: userOffer,
            status: 'accepted',
            finalPrice: userOffer
        };
    }

    // Gradual reduction
    const reduction = Math.floor(gap * 0.4); // Give 40% of the difference
    const newCounter = Math.max(minPrice, lastOffer - reduction);

    if (newCounter === minPrice) {
        return {
            text: getRandom(MESSAGES.finalPrice(newCounter)),
            offer: newCounter,
            status: 'ongoing'
        };
    }

    return {
        text: getRandom(MESSAGES.counterOffer(newCounter)),
        offer: newCounter,
        status: 'ongoing'
    };
};
