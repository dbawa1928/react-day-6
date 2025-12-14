import { useEffect, useState } from "react";


function Users() {
const [users, setUsers] = useState([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState(null);


useEffect(() => {
const fetchUsers = async () => {
try {
const response = await fetch(
"https://jsonplaceholder.typicode.com/users"
);


if (!response.ok) {
throw new Error("Failed to fetch users");
}


const data = await response.json();
console.log("API Response:", data); // ✅ DEBUG


setUsers(data);
setLoading(false);
} catch (err) {
console.log("API Error:", err); // ✅ DEBUG
setError("Something went wrong");
setLoading(false);
}
};


fetchUsers();
}, []);


if (loading) return <h2>Loading...</h2>;
if (error) return <h2>Error...</h2>;


return (
<div>
<h2>Users List</h2>
{users.map((user) => (
<div key={user.id} style={{ marginBottom: "10px" }}>
<p><strong>Name:</strong> {user.name}</p>
<p><strong>Email:</strong> {user.email}</p>
<hr />
</div>
))}
</div>
);
}


export default Users;