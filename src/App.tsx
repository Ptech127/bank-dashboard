import { useState } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Pie } from 'react-chartjs-2';
import './App.css';

ChartJS.register(ArcElement, Tooltip, Legend);

function App() {
  const [homeValue, setHomeValue] = useState(3300);
  const [downPayment, setDownPayment] = useState(1100);
  const [interestRate, setInterestRate] = useState(5);
  const [tenure, setTenure] = useState(25);

  const loanAmount = homeValue - downPayment;
  const totalLoanMonths = tenure * 12;
  const interestPerMonth = interestRate / 100 / 12;
  
  const monthlyPayment = loanAmount > 0 && interestPerMonth > 0
   ? (loanAmount * interestPerMonth * Math.pow(1 + interestPerMonth, totalLoanMonths)) / 
      (Math.pow(1 + interestPerMonth, totalLoanMonths) - 1)
    : 0;
  
  const totalInterestGenerated = monthlyPayment * totalLoanMonths - loanAmount;

  const data = {
    labels: ['Principle', 'Interest'],
    datasets: [{ data: [loanAmount, totalInterestGenerated], backgroundColor: ['#ffb6c1', '#add8e6'], borderWidth: 0 }],
  };

  return (
    <div className="app">
      <header>Bank of React</header>
      <div className="container">
        <div className="left">
          <div className="input-group">
            <label>Home Value:</label>
            <div className="value">${homeValue}</div>
            <input type="range" min="1000" max="10000" step="100" value={homeValue} onChange={(e) => setHomeValue(Number(e.target.value))} />
            <div className="range-labels"><span>$1000</span><span>$10000</span></div>
          </div>
          <div className="input-group">
            <label>Down Payment:</label>
            <div className="value">${downPayment}</div>
            <input type="range" min="0" max={homeValue} step="100" value={downPayment} onChange={(e) => setDownPayment(Number(e.target.value))} />
            <div className="range-labels"><span>$0</span><span>${homeValue}</span></div>
          </div>
          <div className="input-group">
            <label>Loan Amount:</label>
            <div className="value">${loanAmount}</div>
            <input type="range" min="0" max={homeValue} step="100" value={loanAmount} disabled />
            <div className="range-labels"><span>$0</span><span>${homeValue}</span></div>
          </div>
          <div className="input-group">
            <label>Interest Rate:</label>
            <div className="value">% {interestRate}</div>
            <input type="range" min="0" max="18" step="0.5" value={interestRate} onChange={(e) => setInterestRate(Number(e.target.value))} />
            <div className="range-labels"><span>0%</span><span>18%</span></div>
          </div>
          <div className="input-group">
            <label>Tenure:</label>
            <select value={tenure} onChange={(e) => setTenure(Number(e.target.value))}>
              {[5,10,15,20,25,30].map(y => <option key={y} value={y}>{y} years</option>)}
            </select>
          </div>
        </div>
        <div className="right">
          <h2>Monthly Payment: ${monthlyPayment.toFixed(2)}</h2>
          <div className="chart-wrapper"><Pie data={data} /></div>
        </div>
      </div>
    </div>
  );
}
export default App;
