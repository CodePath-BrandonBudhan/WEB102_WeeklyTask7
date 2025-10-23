import { useEffect, useState } from "react"
import { Link } from "react-router";
const API_KEY = import.meta.env.VITE_APP_API_KEY

export default function CoinInfo({image, name, symbol}) {
    const [price, setPrice] = useState(null);

    useEffect(() => {
        const getCoinPrice = async () => {
            try {
                const response = await fetch(`https://min-api.cryptocompare.com/data/price?fsym=${symbol}&tsyms=USD&tryConversion=true&api_key=${API_KEY}`)
                
                if (!response.ok) {
                    throw new Error(`HTTP Error! Status: ${response.status}`)
                }

                const data = await response.json()

                if (data) setPrice(data)
            
            } 
            catch (error) {
                console.error(error)
            }
        }

        getCoinPrice()
        console.log(`Name: ${name} ImageURL: ${image}`)

    }, [symbol])

    return(
        <div>
            {price? (
                <Link
                    style={{color: "Black"}}    
                    to={`coinDetails/${symbol}`}
                    key={symbol}
                >
                    <li className="main-list" key={symbol}>
                        {image && (
                            <img 
                            className="icons" 
                            src={`https://www.cryptocompare.com${image}`}
                            alt={`Small icon for ${name} crypto coin `}
                            />
                        )}
                        <b>{name}</b>
                        {price && price.USD? `$${price.USD} USD` : null }
                    </li>
                </Link>
            ) : 
            null
            }
        </div>
    );
}