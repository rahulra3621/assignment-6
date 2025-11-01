export default function Usercard({user})
{
    return(
        <>
        <fieldset className="userCard">
                <u><h2>User Details</h2></u>
                <p><label>Id:</label> {user.id}</p>
                <p><label>Name:</label> {user.name}</p>
                <p><label>Username:</label> {user.username}</p>
                <p><label>Email:</label> {user.email}</p>
                <p><label>Phone:</label> {user.phone}</p>
                <p><label>Company:</label> {user.company.name}</p>
                <p><label>Website:</label> {user.website}</p>
                <p><label>Address:</label> {user.address.street}, {user.address.city}, ({user.address.zipcode})</p>
            </fieldset>
        </>
    )
}