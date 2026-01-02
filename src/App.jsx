import React from 'react'
import 'bootstrap/dist/css/bootstrap.min.css';
import Header from './Components/Header.jsx';
import { BrowserRouter,Routes,Route } from 'react-router-dom';
import Home from './Components/Home/Home.jsx';
import myLogo from './assets/a.jpg';

const company = {
  name:"cnc web world",
  logo: myLogo
}
function App() {
  return (
    <>
    <BrowserRouter>
      <Header props={company}/>
      <Routes>
        <Route path="/" element={<Home props={company}/>}></Route>
         <Route path="/about" element={<h1>about_page</h1>}></Route>
         <Route path="/about_page" element={<h1>about_page_1</h1>}></Route>
         <Route path="/about_contact_list" element={<h1>about_contact_list</h1>}></Route>
          <Route path="/about_menu_list" element={<h1>about_menu_list</h1>}></Route>
          <Route path="/Contact" element={<h1>contact_page</h1>}></Route>
           <Route path="/Service" element={<h1>service_page</h1>}></Route>
           <Route path="/service_product" element={<h1>service_product</h1>}></Route>
           <Route path="/manager" element={<h1>manager_page</h1>}></Route>
            <Route path="/Product" element={<h1>product_page</h1>}></Route>
             <Route path="/Gallery" element={<h1>gallery_page</h1>}></Route>
      </Routes>
    </BrowserRouter>

    </>
    
  )
}

export default App
