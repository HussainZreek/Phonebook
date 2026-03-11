import { useState, useEffect } from 'react'
import Filter from './components/filter'
import Form from './components/Form'
import Persons from './components/Persons'
import personServices from './services/persons'
import Notification from './components/Notification'

const App = () => {
  const [persons, setPersons] = useState([]) 
  const [newNumber, setNewNumber] = useState('')
  const [newName, setNewName] = useState('')
  const [filter, setFilter] = useState('')
  const [notificationMessage, setNotificationMessage] = useState(null)

  useEffect(() => {
    personServices
    .getAll()
    .then(response => setPersons(response))
  }, [])

  const personsToShow = persons.filter(person => person.name.toLowerCase().includes(filter.toLowerCase()))
  console.log('Persons is:', persons)
  const addPerson = (event) => {
  event.preventDefault()
  const existingPerson = persons.find(p => p.name === newName)
  const personObject = {
    name: newName,
    number: newNumber
  }
    if (existingPerson) {
      if(window.confirm(`${newName} is already added, replace the old number?`)) {
        const changedPerson = { ...existingPerson, number: newNumber }
        personServices
        .update(existingPerson.id, changedPerson)
        .then(response => {
          setPersons(persons.map(p => p.id !== existingPerson.id ? p : response))
          setNewName('')
          setNewNumber('')
        })
        .catch(error => {
          alert(`The person '${existingPerson.name}' was already removed from server`)
          setPersons(persons.filter(p => p.id !== existingPerson.id))
        })
         setNotificationMessage(`Number of ${existingPerson.name} is changed`)
         setTimeout(() => setNotificationMessage(null), 5000)
    }
    }
      else if (persons.some(p => p.number === personObject.number)) {
      alert(`${newNumber} is already added to phonebook`)
    } else {
    personServices
    .create(personObject)
    .then(response => {setPersons(persons.concat(response))
      setNewName('')
      setNewNumber('')
    })
    setNotificationMessage(`Added ${newName}`)
    setTimeout(() => setNotificationMessage(null), 5000)
} }


  const handleNameChange = (event) => {
    console.log(event.target.value)
    setNewName(event.target.value)
  }

  const handleNumberChange = (event) => {
    console.log(event.target.value)
    setNewNumber(event.target.value)
  }

  const deletePerson = (id) => {
    const person = persons.find(p => p.id === id)
    if(window.confirm(`Delete ${person.name}?`)) {
      personServices
    .remove(id)
    .then(() => {
      setPersons(persons.filter(p => p.id !== id))
    })
    .catch(error => {
        alert(`The person '${person.name}' was already removed from server`)
        setPersons(persons.filter(p => p.id !== id))
      })
       setNotificationMessage(`Deleted ${person.name}`)
    setTimeout(() => setNotificationMessage(null), 5000)
    }
  }

  return (
    <div>
      <h1>Phonebook</h1>
      <Notification message={notificationMessage}/>
      <br/>
      <Filter filter={filter} setFilter={setFilter}/>
      <h3>add a new</h3>
      <Form addPerson={addPerson} newName={newName} newNumber={newNumber} handleNameChange={handleNameChange} handleNumberChange={handleNumberChange}/>
      <h3>Numbers</h3>
      <Persons persons={personsToShow} deletePerson={deletePerson} />
    </div>
  )
}

export default App