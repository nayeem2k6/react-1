import Student from './Loaddata/Users'
import Users from './Loaddata/Person'
import './App.css'

function App() {
  const Person = {
    name: "Jhankar Vaiya",
    age: 30,
    trem: "PH"
  };
  const anotherPerson ={
    name :"kabul",
    age:35,
    Trem:"L2"
  }
   const studentPerson = {
        name : "jodu",
        age : 15,
        isRegular : false,
    }


  return (
    <>
      
      <h1>Hello World {Person.name} {Person.age}+</h1>
      <Users Person={Person} Kabul={anotherPerson}></Users>
      <Student></Student>
      <p>{studentPerson.isRegular ? "regular" : "Irregular"}</p>

      
    </>
  )
}

export default App
