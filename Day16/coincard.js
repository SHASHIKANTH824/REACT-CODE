import React from "react";

const CoinCard = ({Coin})=>{
    const cardstyle = {
        border: '1px solid #ddd',
        borderRadius: '8px',
        padding: '16px',
        width: '220px',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
        textAlign: 'center',
        margin: '16px',
        backgroundColor: '#fff'
    };

    const imagestyle={
        height: '64px',
        width: '64px',
        objectFit: 'cover',
        marginBottom: '12px',
    };

    const titlestyle={
        fontSize: '1.2rem',
        margin: '8px 0',
    }

    const infostyle = {
        fontSize: '0.9rem',
        margin: '4px 0',
    };

    return(
        <div style={cardstyle}>
            <img src={Coin.image} alt={Coin.name} style={imagestyle}></img>
            <h3 style={titlestyle}>{Coin.name}</h3>
            <p style={infostyle}>Price: ${Coin.current_price}</p>
            <p style={infostyle}>Market cap rank: {Coin.market_cap_rank}</p>
        </div>
    );
};


export default CoinCard;