import { useEffect, useState } from 'react'
import './App.css'
import CoinInfo from './components/CoinInfo';

const API_KEY = import.meta.env.VITE_APP_API_KEY

function App() {
  
  const [list, setList] = useState(null);
  const [filteredResults, setFilteredResults] = useState([])
  const [searchInput, setSearchInput] = useState("")


  useEffect(() => {
    const fetchAllCoinData = async () => {
      try {

        const response = await fetch(`https://min-api.cryptocompare.com/data/top/totalvolfull?limit=100&tsym=USD&api_key=${API_KEY}`)
        
        if (!response.ok) {
          throw new Error(`HTTP Error! status: ${response.status}`)
        }
        
        const data = await response.json()
        
        if (data) {
          setList(data)
        }

        

      }
      catch (error) {
        console.error(error)
      }
    }

    fetchAllCoinData()
  }, [])

  const searchItems = searchValue => {
    setSearchInput(searchValue)
    if (searchValue !== "" && list && list?.Data) {
      const filteredData = list?.Data.filter(item => 
        Object.values(item.CoinInfo)
          .join("")
          .toLowerCase()
          .includes(searchValue.toLowerCase())
      )
      setFilteredResults(filteredData)
    } else {
      setFilteredResults(list?.Data)
    }
  }

  return (
    <div className='whole-page'>
      <h1>My Crypto List</h1>

      <input
        type="text"
        placeholder="Search..."
        onChange={(inputString) => searchItems(inputString.target.value)}
      />

      <ul>
        {list && list?.Data && searchInput.length > 0 ? (
          filteredResults
            .map(coin => coin.CoinInfo)
            .filter(coinData =>
              coinData.Algorithm != "N/A" &&
              coinData.ProofType != "N/A"
            )
            .map(coinData =>
              <CoinInfo
                key={coinData.FullName}
                image={coinData.ImageUrl}
                name={coinData.FullName}
                symbol={coinData.Name}
              />
            )
        ) : (
          list?.Data
            .map(coin => coin.CoinInfo)
            .filter(coinData => 
                coinData.Algorithm != "N/A" &&
                coinData.ProofType != "N/A"
            )
            .map(coinData => (
              <CoinInfo
                key={coinData.FullName}
                image={coinData.ImageUrl}
                name={coinData.FullName}
                symbol={coinData.Name}
              />
            ))
        )}
      </ul>
    </div>
  )
}

export default App
