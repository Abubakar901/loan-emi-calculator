import './App.css'

import EmiCalculator from "@/components/EmiCalculator";

import { EmiProvider } from "@/context/EmiContext";

function App() {

  return (
     <EmiProvider>
      <EmiCalculator />
    </EmiProvider>
  )
}

export default App
