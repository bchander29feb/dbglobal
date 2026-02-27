import React from 'react'
import Header from '../components/Header'
import Footer from '../components/Footer'
import { Outlet, useNavigate, useNavigation } from 'react-router-dom'
import Loading from '../components/ui/Loading'


const MainLayout = () => {

  const navigate = useNavigation()
  
  if(navigate.state === 'loading' ) return <Loading />

  return (

    <>
       <div style={{minHeight : '100vh'}}>
        <Header />
          <div className="container mx-auto px-4 py-6">
              <Outlet /> 
          </div>
        <Footer />
       </div>
    </>


  )
}

export default MainLayout