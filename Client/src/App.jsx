import react, { useState } from 'react'
import axios from "axios";
import Head from './Head';
import List from './List';
import './Style.css'

const API_URL = "http://localhost:5000/users";


export const App = (props) => {

  let [Data, setData] = useState([])
  let [input, setInput] = useState("")
  let [Editinput, setEditinput] = useState("")
  let [Index, setIndex] = useState(null)
  let [Data2, setData2] = useState([])
  let [com, setcom] = useState(false)




  return (
    <div>
      <Head Data={Data} setData={setData} input={input} setInput={setInput} Editinput={Editinput} setEditinput={setEditinput} Index={Index} setIndex={setIndex} Data2={Data2} setData2={setData2} />
      <List Data={Data} setData={setData} setEditinput={setEditinput} setIndex={setIndex} Index={Index} Data2={Data2} setData2={setData2} />
    </div>
  )
}

export default App
