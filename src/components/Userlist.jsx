import { useState } from "react"
import Usercard from "./Usercard"


export default function Userlist() {
    const [users, setUsers] = useState([])
    const [selecteduser, setselecteduser] = useState(null)
    async function usersfetch() {
        const res = await fetch("https://jsonplaceholder.typicode.com/users")
        const data = await res.json()
        setUsers(data)
    }
    function handleshowmore(user) {
        setselecteduser(user)
    }
    function handleback() {
        setselecteduser(null)
    }

    if (selecteduser) {
        return (
            <>
                {selecteduser && <Usercard user={selecteduser} />}
                <button onClick={handleback}>← Back to List</button>
            </>
        )
    }


    return (
        <>
            <div>
                <button onClick={usersfetch}>Get All Users</button><br /><br />
                <h2><strong>Users List :-</strong></h2>
                <div className="usercards">
                    {users.map(user => (
                        <fieldset key={user.id}>
                            <p><label>Name: </label>{user.name}</p>
                            <p><label>Email: </label>{user.email}</p>
                            <p><label>Phone: </label>{user.phone}</p>
                            <p><label>Company: </label>{user.company.name}</p>
                            <button onClick={() => handleshowmore(user)}>Show More</button>
                        </fieldset>
                    ))}
                </div>

            </div>
        </>
    )
}