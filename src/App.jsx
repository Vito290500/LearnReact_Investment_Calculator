import Header from "./components/header.jsx"
import Form from "./components/form.jsx"
import TableResult from "./components/table.jsx"

import { calculateInvestmentResults } from "./util/investment.js";
import { useState } from "react"

function App() {

  const [userInput, setUserInput] = useState({
        initialInvestment: '',
        annualInvestment: '',
        expectedReturn: '',
        duration: '',
  })

  function handleOnChange(e){
          
      const { name, value} = e.target;

      setUserInput(prevState => ({
        ...prevState,
        [name]: value
      }))
  }

  const result = calculateInvestmentResults({
      initialInvestment: Number(userInput.initialInvestment),
      annualInvestment: Number(userInput.annualInvestment),
      expectedReturn: Number(userInput.expectedReturn),
      duration: Number(userInput.duration),
  });


  return (
    <>
      <Header />
      <Form handleOnChange={handleOnChange} />
      <TableResult tableContent={result} initialInvestment={userInput.initialInvestment} />
    </>
  );

}

export default App
