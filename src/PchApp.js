import React from 'react'
import {BrowserRouter, Route, Routes} from 'react-router-dom'
import PchNavBar from './components/PchNavBar'
import PchHome from './pages/PchHome'
import PchAbout from './pages/PchAbout'
import PchContact from './pages/PchContact'
import PchProduct from './pages/PchProduct'
import PchProductDetail from './pages/PchProductDetail'
import PchNotFound from './pages/PchNotFound'
import PchUsers from './pages/PchUsers'
import PchUserAdd from './pages/PchUserAdd'
import PchUserEdit from './pages/PchUserEdit'
import PchCategories from './pages/PchCategories'

export default function PchApp() {
  return (
    <div className='container border'>
        <h1>React Route - Demo [Phạm Công Hiếu]</h1>
        <hr/>
        <BrowserRouter>
            <PchNavBar />
            <Routes>
                <Route path='/' element={<PchHome />} />
                <Route path='/about' element = {<PchAbout />} />
                <Route path='/contact' element = {<PchContact />} />

                {/* Nested route  */}
                <Route path='/products' element = {<PchProduct />} >
                  <Route path=":id" element = {<PchProductDetail />} />
                </Route>

                <Route path='/users' element = {<PchUsers />}> </Route>
                <Route path="/users/add" element = {<PchUserAdd />} />
                <Route path="/users/edit/:id" element = {<PchUserEdit />} />

                <Route path='/categories' element = {<PchCategories />}> </Route>

                {/* 404 page  */}
                <Route path='*' element = {<PchNotFound />} />
            </Routes>
        </BrowserRouter>
    </div>
  )
}