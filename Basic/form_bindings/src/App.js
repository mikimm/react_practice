import { useState } from "react";


function App() {
  const [text,setValue]=useState("Edit me");
  const [check, setCheck] = useState(false);
  const [checkedNames, setCheckedNames] = useState([]);
  const count = checkedNames.length;
  const handleChange = (e) => {
    const value = e.target.value;
    const target = e.target.checked
    setCheckedNames((prev) => {
      if (!target) {
        // チェック外れた → 削除
        return prev.filter((name) => name !== value);
      } else {
        // チェックされた → 追加
        return [...prev, value];
      }
    });
  };
  const deleteChecked =()=>{
    setCheckedNames([]);
  }
  const [pick, setPick] = useState('');
  const [select, setSelect] = useState('A');
  const [multiSelect, setMultiSelect] = useState([]);
  return (
    <div className="App">
      {/* Text Input */}
      <h2>Text Input</h2>
      <input value={text}
        onChange={(e) => setValue(e.target.value)}></input>
      <p>{text}</p>
      {/* Checkbox */}
      <h2>Checkbox</h2>
        <input type="checkbox" id="checkbox" onChange={(e) => setCheck(e.target.checked)}/>
        <label for="checkbox">Checked: { check ? 'True' : 'False'}</label>
      {/* Multi Checkbox */}
      <h2>Multi Checkbox</h2>
        <input type="checkbox" id="jack" value="Jack" checked={checkedNames.includes("Jack")? true : false} onChange={handleChange}/>
        <label for="jack">Jack</label>
        <input type="checkbox" id="john" value="John" checked={checkedNames.includes("John")?  true : false} onChange={handleChange}/>
        <label for="john">John</label>
        <input type="checkbox" id="mike" value="Mike" checked={checkedNames.includes("Mike")?  true : false} onChange={handleChange}/>
        <label for="mike">Mike</label>
        <p>Checked names: {JSON.stringify(checkedNames)} Checked number:{count}</p>
        <button onClick={deleteChecked}>delete checked</button>
      {/* Radio */}
      <h2>Radio</h2>
        <input type="radio" id="one" value="One" name="radio" onChange={(e)=>setPick(e.target.value)}/>
        <label for="one">One</label>
        <br/>
        <input type="radio" id="two" value="Two" name="radio"onChange={(e)=>setPick(e.target.value)}/>
        <label for="two">Two</label>
        <p>Picked: {pick}</p>
      <h2>Select</h2>
        <select onClick={(e)=>setSelect(e.target.value)}>
          <option disabled value="">Please select one</option>
          <option>A</option>
          <option>B</option>
          <option>C</option>
        </select>
        <p>Selected:{select}</p> 
      <h2>Multi Select</h2>
      <select
        multiple
        onChange={(e) => {
          const values = Array.from(e.target.selectedOptions, opt => opt.value);
          setMultiSelect(values);
        }}
        style={{ width: "100px" }}
      >
        <option>A</option>
        <option>B</option>
        <option>C</option>
      </select>
      <p>Selected: {JSON.stringify(multiSelect)}</p>
    </div>
  );
}

export default App;
