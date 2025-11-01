import InvestmentTable from "./components/InvestmentTable";
import UserInput from "./components/UserInput";
import { useState } from "react";
function App() {
  const [userInput, setUserInput] = useState({
    initialInvestment: 10000,
    annualInvestment: 1000,
    expectedReturn: 6,
    duration: 10,
  });
  const inputIsValid = userInput.duration >= 1;
  function handleChange(inputId, val) {
    setUserInput((prev) => {
      return {
        ...prev,
        [inputId]: val,
      };
    });
  }
  return (
    <>
      <UserInput userInput={userInput} onChange={handleChange} />
      {inputIsValid && <InvestmentTable input={userInput} />}
    </>
  );
}

export default App;
