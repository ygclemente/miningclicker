import React, { useState } from 'react'


const GameView = () => {

  const [user, setUser] = useState()
  const [click, setClick] = useState(0)
  const [clickValue, setClickValue] = useState(1)
  const [coins, setCoins] = useState(0)

  function clicker(){
    setCoins(coins + clickValue)
  }

  const valores = {
  "Picareta de Madeira": 0,
  "Picareta de Pedra": 100,
  "Picareta de Ferro": 800,
  "Picareta de Diamante": 3000,
  "Picareta de Ruby": 10000,
  "Picareta de Esmeralda": 35000,
  "Picareta de Fogo": 100000,
  "Picareta de Sombras": 500000
};
console.log(valores)
  return (
    <div className='imgLogo'>
      
      <img src="./Logo.jpg" alt="pdm" width={180} height={180}/>
      <img src="./Picareta de Madeira.jpg" alt="pdm" width={180} height={180}/>
      <img src="./Picareta de Pedra.jpg" alt="pdm" width={180} height={180}/>
      <img src="./Picareta de Ferro.jpg" alt="pdm" width={180} height={180}/>
      <img src="./Picareta de Diamante.jpg" alt="pdm" width={180} height={180}/>
      <img src="./Picareta de Ruby.jpg" alt="pdm" width={180} height={180}/>
      <img src="./Picareta de Esmeralda.jpg" alt="pdm" width={180} height={180}/>
      <img src="./Picareta de Fogo.jpg" alt="pdm" width={180} height={180}/>
      <img src="./Picareta de Sombra.jpg" alt="pdm" width={180} height={180}/>
      <div>
         <img src="./Diamante.jpg" alt="pdm" width={180} height={180}/>
         <img src="./Moeda.jpg" alt="pdm" width={180} height={180}/>
         <h1>{coins} moedas</h1>
         
         
      </div>
     
      
      <div>
        <img src="./Bloco de Pedra.jpg" alt="pdm" width={180} height={180} onClick = {clicker}/>
      </div>
      

    </div>
  )
}

export default GameView
