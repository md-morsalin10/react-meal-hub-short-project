
import { Suspense } from 'react'
import './App.css'
import FoodSection from './component/FoodSection/FoodSection'
import NavbarSection from './component/NavbarSection/NavbarSection'

const foodPromise = fetch('https://themealdb.com/api/json/v1/1/search.php?f=a')
  .then(res => res.json())
function App() {


  return (
    <>
      <NavbarSection></NavbarSection>
      <Suspense fallback={<p>Loading...</p>}>
        <FoodSection foodPromise={foodPromise}></FoodSection>
      </Suspense>
    </>
  )
}

export default App
