import { useState } from "react";


function App() {
  const [list,setList] = useState([1, 2, 3])
  const [show,setShow] = useState(true)
  const addNumber = (addValue) => {
    // ...スプレッド構文で既存のlistを展開し、新しいaddValueを追加して新しい配列を作る
    list.push(addValue)
    setList([...list, addValue]);
  };
  const popNumber= (id) => {
    // ...スプレッド構文で既存のlistをfilterして新しい配列をセットする。
    const newList = list.filter(list => list!==id);
    setList(newList);
  };
  const reverse =()=>{
    setList([...list].reverse());
  }
  return (
    <div className="App">
      <button >Toggle List</button>
      <button onClick={()=>addNumber(list.length+1)}>Push Number</button>
      <button onClick={()=>popNumber(list.length)}>Pop Number</button>
      <button onClick={reverse}>Reverse List</button>
      {list}
    </div>
  );
}

export default App;
