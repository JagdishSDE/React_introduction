import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Item from './components/Item' 
import ItemDate from './components/Itemdate'

function App() {
  const [count, setCount] = useState(0)
  // const ItemTwoName = " Bonjour ";

  //api-response way (array of objects)
  const response = [
    {
      itemName: "alpha",
      itemDate: "20",
      itemMonth: " June ",
      itemyear: "1998"
    },
    {
      itemName: "beta",
      itemDate: "21",
      itemMonth: " july ",
      itemyear: "1999"
    },
    {
      itemName: "gamma",
      itemDate: "22",
      itemMonth: " august ",
      itemyear: "2000"
    }
  ]
  return (
    <>
{/* 
      <Item name="Hello-World!"></Item>
      <ItemDate day="20" month=" June " year="1989"></ItemDate>

      <Item name={ItemTwoName}></Item>
      <ItemDate day="201" month=" August " year="1999"></ItemDate>
      
      <Item name="Nihao!"></Item>
      <ItemDate day="2011" month=" September " year="2019"></ItemDate>
         */}

      <Item name={response[0].itemName}></Item>
      <ItemDate day={response[0].itemDate} month={response[0].itemMonth} year={response[0].itemyear}></ItemDate>
         
      <Item name={response[1].itemName}></Item>
      <ItemDate day={response[1].itemDate} month={response[1].itemMonth} year={response[1].itemyear}></ItemDate>

      <Item name={response[2].itemName}></Item>
      <ItemDate day={response[2].itemDate} month={response[2].itemMonth} year={response[2].itemyear}></ItemDate>   
    </>
  )
}

export default App
