import React , {memo} from 'react'

// function ChildComponent() {
//   return (
//     <div>ChildComponent</div>
//   )
// }
const ChildComponent = memo((props)=>{
    console.log(props.count)
    console.log(props.printHello())
    return <div>Child Component</div>
})
//Mai memo hu mera kaam hai kisi bhi child component
//ko rerender hone se rokna agr uske props chnge nhi ho rhe toh
//main ek component return krta hu.

export default ChildComponent