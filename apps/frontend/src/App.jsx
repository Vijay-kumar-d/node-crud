import { useState, useEffect } from 'react'
import './App.css'
import {List} from 'react-window';
import UserRow from './components/UserRow';
import {useSelector, useDispatch} from "react-redux"
import {increment, decrement} from "./features/counter/counterSlice"

function App() {
    const API_URL = import.meta.env.VITE_API_URL;

    const [users, setUsers] = useState([]);
    const [selectedUser, setSelectedUser] = useState(null);

    //dispatch actions
    const dispatch = useDispatch();

    // Read count from Redux store
    const count = useSelector((state) => state.counter.count);
    
    const [formData, setFormData] = useState({
      name: "",
      email: "",
      age: "",
    })
    
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // GET Api - Retrieve all Users
      const fetchUsers = async () => {
        try{
          setLoading(true);
          setError("");

          const response = await fetch(`${API_URL}/api/users`);

          if(!response.ok) {
            throw new Error("Failed to fetch users");
          }

          const data = await response.json();
          setUsers(data.users);
        }
        catch (err) {
          setError(err.message);
        }
        finally {
          setLoading(false);
        }
      }

      // POST Api - Create a new user
      const handleSubmit = async(e) => {
        e.preventDefault();

        try{
          setError("");

          const response = await fetch(
            `${API_URL}/api/users`,
            {
              method: "POST",
              headers: {
                "Content-Type" : "application/json"
              },
              body: JSON.stringify({
                ...formData,
                age: Number(formData.age),
              })
            }
          );

          const data = await response.json();

          if(!response.ok) {
            throw new Error(data.message || "Failed to create user");
          }

          alert("User created successfully");

          setFormData({
            name: "",
            email: "",
            age: "",
          })

          fetchUsers();
        } catch (err) {
          setError(err.message);
        }
      };

      // Handle input change
      const handleChange = (e) => {
        const {name, value} = e.target;

        setFormData((prev) => ({
          ...prev,
          [name]: value,
        }))
      };

      // GET - get user by ID
      const getUserById = async (id) => {
        try{
          const response = await fetch(`${API_URL}/api/users/${id}`);
          if(!response.ok) {
            throw new Error("Failed to fetch user by ID");
          }
          const data = await response.json();
          setSelectedUser(data.user);
        } catch (err) {
          setError(err.message);
          setSelectedUser(null);      
        }
      }

      // PUT - Update user by ID
      const updateUser = async (id) => {
        try{
          setError("");

          const response = await fetch(`${API_URL}/api/users/${id}`, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              ...formData,
              age: Number(formData.age),
            }),
          });

          const data = await response.json();

          if(!response.ok){
            throw new Error(data.message || "Failed to update user");
          }
          alert("User updated successfully");
          setSelectedUser(null);

          setFormData({
            name: "",
            email: "",
            age: "",
          })

          await fetchUsers();

        } catch (err) {
          setError(err.message);
        }
      }

      // Fetch users when component mounts
      useEffect(() => {
        const loadUsers = async () => {
          try {
            setLoading(true);
            setError("");

            const response = await fetch(
              `${API_URL}/api/users`
            );

            if (!response.ok) {
              throw new Error("Failed to fetch users");
            }

            const data = await response.json();
            setUsers(data.users);
          } catch (err) {
            setError(err.message);
          } finally {
            setLoading(false);
          }
        };

        loadUsers();
      }, [API_URL]);
      
      const handleEdit = (user) => {
        setSelectedUser(user);

        setFormData({
          name: user.name,
          email: user.email,
          age: user.age,
        });
      };

      const handleUpdate = (e) => {
        e.preventDefault();
        if(selectedUser) {
          updateUser(selectedUser._id);
        }
      }

      // DELETE - delete user by ID
      const deleteUser = async (id) => {
        try{
          const response = await fetch(`${API_URL}/api/users/${id}`,
          {
            method: "DELETE",
          });
           const data = await response.json();

           if(!response.ok){
            throw new Error(data.message || "Failed to delete user")
           }
           alert("User deleted successfully");

           //Refresh users after deletion
           await fetchUsers();

           // Clear selected user if the deleted user was beign viewd
           if(selectedUser?._id === id){
              setSelectedUser(null);
           }
        }
        catch(err) {
          setError(err.message);
        }
      }

      const getValidatorMessage = () => { 
        if(count === 10) {
          return "Cannot increment beyond 10";
        }
        if(count === 0) {
          return "Cannot decrement below 0";
        }
        return "Value within range";
      }

      const inputClass = 
      "w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200";
      const primaryBtn = 
      "rounded-md bg-blue-600 px-4 py-2 text-sm font-medium text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50";
      const secondaryBtn =
      "rounded-md border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100"

    return (
    <>
      <div className="mx-auto max-w-3xl p-6 space-y-6">
        {/* Counter */}
          <div className="flex items-center gap-4 bg-white rounded-xl p-4 shadow">
            <button className={primaryBtn} onClick={() => dispatch(decrement())} disabled={count === 0}>-</button>
            <span className="w-8 text-center text-lg font-semibold">{count}</span>
            <button className={primaryBtn} onClick={() => dispatch(increment())} disabled={count === 10}>+</button>
            <p className="text-sm text-gray-500">{getValidatorMessage()}</p>
          </div>        

          <h1 className="text-2xl font-bold">User Management</h1>

        {/* Add a new user */}
          <section className="bg-white rounded-xl p-6 shadow">
            <h2 className="mb-4 text-lg font-semibold">Add User</h2>

            <form onSubmit = {handleSubmit} className="grid grid-cols-1 gap-3 sm:grid-cols-3"> 
              <input 
                type="text" 
                name="name" 
                placeholder="Name" 
                required
                value={formData.name}
                onChange={handleChange} 
                className={inputClass} />
              <input 
                type="email" 
                name="email" 
                placeholder="Email" 
                required
                value={formData.email}
                onChange={handleChange} 
                className={inputClass} />
              <input 
                type="number" 
                name="age" 
                placeholder="Age" 
                required
                value={formData.age}
                onChange={handleChange} 
                className={inputClass} />

              <button type="submit" className={`${primaryBtn} sm:col-span-3`}>Add User</button>
            </form>
          </section>
          

          {error && <p className="rounded-md border border-red-200 bg-red-50 px-4 py-2 text-sm text-red-700">{error}</p>}


        {/* List */}
          <section className="rounded-xl bg-white p-6 shadow">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="text-lg font-semibold">All users({users.length})</h2>
              <button onClick={fetchUsers} className={secondaryBtn}>Refresh users</button>
            </div>


            {loading && <p className="animate-pulse text-gray-500">Loading users...</p>}

            {
              users.length > 0 && (
                <List
                  rowComponent={UserRow}
                  rowCount={users.length}
                  rowHeight={130}
                  rowProps={{
                    users,
                    onView: getUserById,
                    onEdit: handleEdit,
                    onDelete: deleteUser
                  }}
                  overscanCount={2}
                  style={{
                    height: 500,
                    width: "100%",
                  }}
                />
              )
            }
          </section>
            
        {/* Details */}
        {
          selectedUser && (
            <section className="rounded-xl bg-white p-6 shadow">
              <h2 className="mb-2 text-lg font-semibold">User Details</h2>
              <p><span className="font-semibold">Name:</span> {selectedUser.name}</p>
              <p><span className="font-semibold">Email:</span> {selectedUser.email}</p>
              <p><span className="font-semibold">Age:</span> {selectedUser.age}</p>
            </section>
          )
        }

        {/* Edit */}
        {
          selectedUser && (
            <section className="rounded-xl bg-white p-6 shadow">
              <h2 className="mb-2 text-lg font-semibold">Edit User</h2>
              <form onSubmit={handleUpdate} className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <input 
                  type="text" 
                  name="name" 
                  placeholder="Name" 
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className={inputClass}
                  />
                  <input 
                  type="email" 
                  name="email" 
                  placeholder="Email" 
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className={inputClass}
                  />
                  <input 
                  type="number" 
                  name="age" 
                  placeholder="Age" 
                  required
                  value={formData.age}
                  onChange={handleChange}
                  className={inputClass}
                  />
                  <div className="flex gap-2 sm:col-span-3">
                    <button type="submit" className={primaryBtn}>Update User</button>
                    <button type="button" className={secondaryBtn} onClick={() =>{
                      setSelectedUser(null);
                      setFormData({
                        name:"",
                        email:"",
                        age:"",
                      });
                    }}>Cancel</button>
                  </div>
              </form>
            </section>
          )
        }
      </div>
    </>
  )
}

export default App;
