import { useState } from 'react'
import './App.css'

function App() {

  const [ammount, setAmmount] = useState("");
  const [rate, setRate] = useState("");
  const [year, setYear] = useState("");
  const [result, setResult] = useState();
  const [total, setTotal] = useState();
  const [error, setError] = useState("");

  const calculateInterest = (e) => {
    e.preventDefault();

    if (!ammount || !rate || !year) {
      setError("Please Enter all Data");
      return;
    }

    const amt = Number(ammount);
    const r = Number(rate);
    const y = Number(year);

    if (amt <= 0 || r <= 0 || y <= 0) {
      setError("All values must be greater than 0");
      return;
    }

    setError("");

    const simpleInterest = (amt * r * y) / 100;
    setResult(simpleInterest);

    const totalamount = amt + simpleInterest;
    setTotal(totalamount);
  }

  const handleReset = () => {
    setAmmount("");
    setRate("");
    setYear("");
    setResult(undefined);
    setTotal(undefined);
    setError("");
  }

  return (
    <>
      <form onSubmit={calculateInterest}>

        <h1>Interest Calculator</h1>

        <label>Amount</label>
        <input
          type="number"
          placeholder='Enter Amount'
          value={ammount}
          onChange={(e) => setAmmount(e.target.value)}
          autoFocus
        />

        <label>Rate (%)</label>
        <input
          type="number"
          placeholder='Enter Rate'
          value={rate}
          onChange={(e) => setRate(e.target.value)}
        />

        <label>Year</label>
        <input
          type="number"
          placeholder='Enter Year'
          value={year}
          onChange={(e) => setYear(e.target.value)}
        />

        <button>Calculate</button>
        <button type="button" onClick={handleReset}>Reset</button>

        {error && <p style={{ color: "red" }}>{error}</p>}

        {result !== undefined && (
          <div>
            <p>Simple Interest: {result.toFixed(2)}</p>
            <p>Total Amount: {total.toFixed(2)}</p>
          </div>
        )}
      </form>
    </>
  )
}

export default App