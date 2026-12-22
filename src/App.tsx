import { useState } from 'react'
import './App.css'

function App() {
  const [theme, setTheme] = useState("light")                                       

  function toggleTheme () {
    theme == "light" ? setTheme("dark") : setTheme("light");
  }


  return (
    <div className={`container ${theme}`} onClick={toggleTheme}>
      <div className="hero">Patrick.</div>
    </div>
  )
}

export default App;
