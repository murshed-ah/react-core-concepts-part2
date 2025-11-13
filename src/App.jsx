import Counter from './counter'
import Cricket from './Cricket'
import './App.css'

function App() {

  function handleClick() {
    alert('Button clicked!')
  }

  const handleClick3 = () => {
    alert('Button clicked third time!')
  }

  const handleAdd5 = (num) => {
    const newNum = num + 10;
    alert(newNum);
  }

  
  return (
    <>

      <h3>Vite + React</h3>
       
      <Counter></Counter>
      <Cricket></Cricket> 

      <button onClick={handleClick}>Click Me</button>

      <button onClick={handleClick3}>Press me </button>

      <button onClick={() => alert("clicked fourth time")}>Kick Me</button>

     <button onClick={() => handleAdd5(39)}>Kerpa Me </button>




    </>
  )
}

export default App
