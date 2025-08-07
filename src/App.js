import React from 'react';
import './App.css';
import { useEffect,useState } from 'react';

function App() {
  const [heure, setHeure] = useState(new Date());

  useEffect(() => {  
    const timer = setInterval(() => {
      setHeure(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    
    <table style={{border: '1px solid black', width: '200px', textAlign: 'center'}}>
      <thead style={{border: '1px solid black'}}> 
        <tr >
          <th style={{border: '1px solid black'}}>Heure</th>
          <th style={{border: '1px solid black'}}>Minutes</th>
          <th style={{border: '1px solid black'}}>Secondes</th>
        </tr>
      </thead>
      <tbody >
        <tr>
          <td >{heure.getHours()}</td>
          <td >{heure.getMinutes()}</td>
          <td >{heure.getSeconds()}</td>
        </tr>
      </tbody>
    </table>
  );
}

export default App;
