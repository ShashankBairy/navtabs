import { useState } from "react";
import "./paymenttab.css"
import { NavLink, Routes, Route, Navigate } from "react-router-dom";

const Cash = () => <div>Cash Mode</div>
const DD = () => <div>DD Mode</div>
const Cheque = () => <div>Cheque Mode</div>
const Card = () => <div>Card Mode</div>


const FeePayment = () =>{
    
    const [paymentmode, setPaymentMode] = useState('Cash');

    const paymentmodes = [
        {label:'Cash', path:'/payments/fee-payment/cash'},
        {label:'DD', path:'/payments/fee-payment/dd'},
        {label:'Cheque', path:'/payments/fee-payment/cheque'},
        {label:'Credit/Dedit Card', path:'/payments/fee-payment/card'}
    ]

    return(
        <div className="student_payments_fee_payment_content">
         <div className="student_payment_mode_tab">
            <div className="student_fee_due_amount">
               <p className="mb-0">46,000</p>
            </div>
            <div className="student_payments_mode_nav_tab">
               <nav className="navbar">
                  <ul className="navbar-nav">
                    {paymentmodes.map((mode)=>(
                        <li
                        className='nav-item' key={mode.label}
                        >
                          <NavLink
                          to={mode.path}
        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
        end
                          >{mode.label}</NavLink>
                        </li>
                    ))}
                  </ul>
               </nav>
            </div>
         </div>
         <div className="student_payment_mode_tab_content">
           <Routes>
               <Route path="" element={<Navigate to="cash" replace />} />
                <Route path="cash" element={<Cash />} />
                <Route path="dd" element={<DD />} />
                <Route path="cheque" element={<Cheque />} />
                <Route path="card" element={<Card />} />
           </Routes>
         </div>
        </div>
    )
}

export default FeePayment;