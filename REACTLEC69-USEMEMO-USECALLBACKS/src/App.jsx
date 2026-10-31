import { useState,useMemo, useCallback} from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'
import ChildComponent from './components/ChildComponent'
function sum(){
    let a = 0;
    for(let i=0;i<100000;i++){
      a+=i;
    }
    return a;
  }
  // function printHello(){
  //   console.log('Mai hr rerender me naya referenece banuga toh jis bhi component me as a prop jaunga use hr app ke rerender hone pe rerender karaunga')
  // }

function App() {
  const [count, setCount] = useState(0)
  
  const memoizedPrintHello = useCallback(()=>{
    console.log('Mai hu use callback mai ek callback function return krunga aur rerender tbhi hounga jb meri dependency array change hogi')
  },[])
  const value = useMemo(()=>{
    console.log('MEMO HU MAI AUR MARA KAAM HAI KISI BHI TIME TAKING TASK KI VALUE KO STORE KATA KR RKHNA JISE KI COMPONENT RERENDER HONE PE JYADA TIME NA LAGE MAI EK VALUE RETURN KRTA HU AUR MAI BHI USEEFFECT KI TARAH DEPENDENCY ARRAY PE DEPEND KRTA HU')

    return sum();
  },[]);
  let obj = {
    count,
    printHello:memoizedPrintHello
  }
  return (
    <>
      <h1>HI</h1>
      <h2>Count : {count}</h2>
      <button onClick={()=> setCount((p)=>p+1)}>Increase</button>
      <h3>{value}</h3>
      <ChildComponent {...obj}
      //count={count}
      />
    </>
  )
}

export default App
