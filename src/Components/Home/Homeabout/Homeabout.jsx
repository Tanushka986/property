import React from 'react';
import './Homeabout.css';
// Change line 4 to this:
// Ye try karein, isme ../ ki galti nahi hogi
// 1. Homeabout se bahar nikle (Home mein)
// 2. Home se bahar nikle (Components mein)
// 3. Phir "page" folder ke andar jayein

import page from "../../page/page.json";
import { Link } from 'react-router-dom';
import pagedata from '../../page/page.json'
import { Col, Row } from 'react-bootstrap';

function Homeabout() {
  return (
    <section className="homeabout container my-5 d-flex">
       {/*<div className="three-box text-white text-white pe-1">
        <h1>our services</h1>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Reiciendis consequuntur voluptas sequi quasi ea, possimus perferendis aspernatur quaerat quae cupiditate dolore maiores nulla at similique tempore, doloribus doloremque exercitationem illum? Minus de facilis aliquid aut error numquam alias est nesciunt aliquam impedit, consequuntur vitae aui unde, vel laboriosam soluta possimus tempore pariatur necessitatibus dignissimos?</p>
       </div>
       <div className="three-box">
          <h1>our services</h1>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Reiciendis consequuntur voluptas sequi quasi ea, possimus perferendis aspernatur
          quaerat quae cupiditate dolore maiores nulla at similique tempore, doloribus doloremque exercitationem illum? Minus de facilis aliquid aut error numquam alias est nesciunt aliquam impedit, consequuntur vitae aui unde, vel laboriosam soluta possimus tempore pariatur necessitatibus dignissimos?</p>
       </div>
        <div className="three-box">
          <h1>our services</h1>
        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Reiciendis consequuntur voluptas sequi quasi ea, possimus perferendis aspernatur
          quaerat quae cupiditate dolore maiores nulla at similique tempore, doloribus doloremque exercitationem illum? Minus de facilis aliquid aut error numquam alias est nesciunt aliquam impedit, consequuntur vitae aui unde, vel laboriosam soluta possimus tempore pariatur necessitatibus dignissimos?</p>
       </div>*/}
      <Row>
         {
            pagedata.map((item,index)=>{
               return  <Col ><div className="three-box" key={index}>
                  <h1>{item.title}</h1>
                     <p>{item.subtitle}</p></div>
               </Col>
            })
         }
      </Row>   
       
    </section>
  );
}

export default Homeabout;