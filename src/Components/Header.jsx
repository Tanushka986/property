import React from 'react';
import {Container,Nav,Navbar,NavDropdown} from 'react-bootstrap';
import './Header.css'
import { Link } from 'react-router-dom';
import menu from "./Menu_json_api/Menu.json";

{/*function MainMenu({Tanushka}){
  return(
    <>
    <Link to={Tanushka.link} className="nav-link">{Tanushka.lable}</Link>
    </>
  )
}*/}

// Pehle: function MainMenu({Tanushka})
// Ab: className ko bhi destructure karein
function MainMenu({ Tanushka, className }) {
  return (
    <>
      {/* className={className} yahan likhna zaroori hai */}
      <Link to={Tanushka.link} className={`nav-link ${className}`}>
        {Tanushka.lable}
      </Link>
    </>
  );
}

 function SubMenu({para}){
  return(
    <>
    <NavDropdown title={para.lable}>
      {
          para.dropdown.map((item, index) => {
            // यहाँ गलती थी: 'para' की जगह 'Tanushka' लिखना होगा
            return <MainMenu Tanushka={item} key={index} className="text-white bg-black"/>

          })
        }
    </NavDropdown>
    </>
  )
 }




  
  


{/*function SubMenu({ para }) {
  return (
    <>
      <NavDropdown title={para.lable} id="basic-nav-dropdown">
        {/* यहाँ से फालतू return और extra brackets हटा दिए गए हैं */}
        {/*{
          para.dropdown.map((Tanushka, index) => {
            // Dropdown के अंदर NavDropdown.Item का उपयोग करना बेहतर होता है
            return (
              <NavDropdown.Item as={Link} to={Tanushka.link} key={index}>
                {Tanushka.lable}
              </NavDropdown.Item>*/}
           {/*} )
          })
        }
      </NavDropdown>
    </>
  )
}*/}


function BasicExample({props}) {
  return (
    <Navbar expand="lg" className="">
      <Container fluid="md">
        <Link to="" className="navbar-brand">
          <img src={props.logo} width="45px" height="45px"/>&nbsp;
          <span>{props.name}</span>
        </Link>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto my-2 my-lg-0">
           {/*<Link to="/" className="nav-link">Home</Link>
           <Link to="/about" className="nav-link">About</Link>
           <Link to="/contact" className="nav-link">Contact us</Link>
           <Link to="/service" className="nav-link">Service</Link>
           <Link to="/product" className="nav-link">Product</Link>
           <Link to="/gallery" className="nav-link">Gallery</Link>*/}
              {
                 menu.map((item,index)=>{
                  if(item.isDropdown == true){
                    return <SubMenu para={item} key={index}/>
                  }
                  return <MainMenu Tanushka={item} key={index}/>
                  
                 })
              }
         
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default BasicExample;