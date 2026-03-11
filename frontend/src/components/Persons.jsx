import Person from "./Person"

const Persons = ({persons, deletePerson}) => {
    return (
        <ul>
            {persons.map(person => <Person person={person} key={person.id} deletePerson={deletePerson}/>)}
        </ul>
    )
}

export default Persons