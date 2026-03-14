import { useEffect, useState } from "react"
import { FixedSizeList } from "react-window";

const VritualizationData = () => {
 const [users, setUsers] = useState([]);
 const [search, setSearch] = useState('')
//  const [page, sePage] = useState(0);
//  let limit = 10
 const getDat = async () => {
    try{
        // let res = await fetch(`https://randomuser.me/api/?results=1000?_page=${page}&_limit={limit}`)
        let res = await fetch('https://randomuser.me/api/?results=1000');
        let resData = await res.json();
        // console.log(resData.results)
        setUsers(resData.results)
    }
    catch(erro){
        console.log(erro)
    }
 }

  const fileredData = users.filter((items) => {
    return `${items.name.first} ${items.name.last}`.toLowerCase().includes(search.toLowerCase())
  })


 useEffect(() => {
    getDat()
 },[]);



  const UserRow = ({index, style}) => {
    const user = fileredData[index]
  
    return (
       
            <>
             
            <div style={style}>
                    <p> {index + 1} </p>
                    <p> {user.name.first}</p>
                    <p> {user.name.last}</p>
                    <p> {user.email}</p>
            </div>
            
            </>
    )

  }


 
  return (
    <>
    <div>
    <input type="text" name="search" value={search}
    onChange={(e) => setSearch(e.target.value)}
    />
    </div>
      <FixedSizeList
      width ={800}
      height= {400}
      itemCount ={fileredData.length}
      itemSize ={100}
      >
            {props => <UserRow {...props} />}
      </FixedSizeList>
    </>
  )



}

export default VritualizationData