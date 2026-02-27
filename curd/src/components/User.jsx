import { useEffect, useState } from "react"
import axios from "axios"


const User = () => {
    
    const [data, setData] = useState([])
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState(null)
    const [newUser , setNewUser] = useState('')
   

  const getData = async() => {
        setIsLoading(true)
        try{
            const res  = await axios.get('https://jsonplaceholder.typicode.com/users');
             setData(res.data)
           
            //  setIsLoading(false)
        }
        catch(err){
          setError(err.message)
        //   setIsLoading(false)
        }finally{
            setIsLoading(false)
        }

        }
    useEffect(() => {
        getData();
      
    },[]);


     const postData = async(e) => {
        e.preventDefault()

       const newUserObj = {
        id: data.length + 1,
        name: newUser,
        email : 'bhuvan.chander@gamil.com',
        username : 'bhargav29feb'
    };

    console.log('data is', ...data)
    setData([...data, newUserObj]);
         
        try{
            const res = await axios.post('https://jsonplaceholder.typicode.com/users', newUserObj)
        }
        catch(erro){
            console.log(erro.message)
        }

     }

     const handleDelete = async (id ) => {
        const dletedData =  data.filter((user) => user.id !== id)
         setData(dletedData)
       
         try{
            await axios.delete(`https://jsonplaceholder.typicode.com/users/${id}`)
         }
         catch(error){
            console.log(error.message)
         }
          

     }


     return (
        <>
        
          <form onSubmit={postData}>
            <input type="text" name='addUser' onChange={(e) => setNewUser(e.target.value)}  />
            <button type="submit">Add New User </button>
          </form>

          <table border='1'>
            <thead>
                <tr>
                    <th>Name :</th>
                    <th>Email :</th>
                    <th>UserName : </th>
                     <th>Action : </th>
                </tr>
            </thead>
            <tbody>
                {data.map((userData) => {
                    return<tr key={userData.id}><td>{userData.name} </td><td>{userData.email}</td><td>{userData.username}</td> 
                     <td><button onClick={() => handleDelete(userData.id)}>Delete</button> </td>
                    </tr>
                })}
            </tbody>
          </table>
        </>
     )

}

export default User