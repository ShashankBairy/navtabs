import { useState } from "react";
import "./paymenttab.css"
import { NavLink, Routes, Route, Navigate} from 'react-router-dom';
import FeePayment from "./FeePayment";

const Cancellation = () => <div>Cancellation Page</div>;
const Concession = () => <div>Concession Page</div>;
const PocketMoneyIssues = () => <div>PM Issues Page</div>;
const FeeInstallments = () => <div>Fee Installments Page</div>;
const Refunds = () => <div>Refunds Page</div>;
const AkashBooks = () => <div>Akash Books Page</div>;
const Uniform = () => <div>Uniform Page</div>;
const Transfers = () => <div>Transfers Page</div>;

const Paymenttab = () =>{
    const [currentpaymenttabs, setCurrentPaymentTabs] = useState('Payments');
    const paymenttabs =[
       { label: 'Payments', path: '/payments/fee-payment' },
    { label: 'Cancellation', path: '/payments/cancellation' },
    { label: 'Concession', path: '/payments/concession' },
    { label: 'PM Issues', path: '/payments/pocketmoneyissues' },
    { label: 'Fee Installments', path: '/payments/fee-installments' },
    { label: 'Refunds', path: '/payments/refunds' },
    { label: 'Akash Books', path: '/payments/akash-books' },
    { label: 'Uniform', path: '/payments/uniform' },
    { label: 'Transfers', path: '/payments/transfers' },
    ]
    return(
        <>
         <div className="student_payment_left_top_nav_content">
            <div className='student_left_top_icon_heading'>
                     <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
<g filter="url(#filter0_d_3090_3228)">
<rect x="3" y="3" width="42" height="42" rx="7" fill="#3425FF"/>
<path d="M23.0183 18.7593H28.9086M19.0915 18.7593H20.0732M19.0915 23.6678H20.0732M19.0915 28.5764H20.0732M23.0183 23.6678H28.9086M23.0183 28.5764H28.9086M14.6738 23.6678C14.6738 19.2717 14.6738 17.0727 16.0394 15.7072C17.4049 14.3416 19.603 14.3416 24 14.3416C28.3961 14.3416 30.5952 14.3416 31.9607 15.7072C33.3263 17.0727 33.3263 19.2708 33.3263 23.6678C33.3263 28.0639 33.3263 30.2629 31.9607 31.6285C30.5952 32.9941 28.3971 32.9941 24 32.9941C19.604 32.9941 17.4049 32.9941 16.0394 31.6285C14.6738 30.2629 14.6738 28.0649 14.6738 23.6678Z" stroke="white" stroke-width="1.47256" stroke-linecap="round" stroke-linejoin="round"/>
</g>
<defs>
<filter id="filter0_d_3090_3228" x="0.95122" y="0.95122" width="46.0976" height="46.0976" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB">
<feFlood flood-opacity="0" result="BackgroundImageFix"/>
<feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/>
<feOffset/>
<feGaussianBlur stdDeviation="1.02439"/>
<feComposite in2="hardAlpha" operator="out"/>
<feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/>
<feBlend mode="normal" in2="BackgroundImageFix" result="effect1_dropShadow_3090_3228"/>
<feBlend mode="normal" in="SourceGraphic" in2="effect1_dropShadow_3090_3228" result="shape"/>
</filter>
</defs>
</svg>
                    <div className='student_left_top_heading'>
                      <p className='heading mb-0'>Payments</p>
                      <p className='description mb-0'>Get All Students Details Regarding Fee Payment And More..</p>
                    </div>
                  </div>
            <div className="student_payment_history_button">
                <button>History
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M10 17.5C8.25 17.5 6.70139 16.9689 5.35417 15.9067C4.00694 14.8444 3.13194 13.4867 2.72917 11.8333C2.67361 11.625 2.71528 11.4342 2.85417 11.2608C2.99306 11.0875 3.18056 10.9867 3.41667 10.9583C3.63889 10.9306 3.84028 10.9722 4.02083 11.0833C4.20139 11.1944 4.32639 11.3611 4.39583 11.5833C4.72917 12.8333 5.41667 13.8542 6.45833 14.6458C7.5 15.4375 8.68056 15.8333 10 15.8333C11.625 15.8333 13.0036 15.2675 14.1358 14.1358C15.2681 13.0042 15.8339 11.6256 15.8333 10C15.8328 8.37444 15.2669 6.99611 14.1358 5.865C13.0047 4.73389 11.6261 4.16778 10 4.16667C9.04167 4.16667 8.14583 4.38889 7.3125 4.83333C6.47917 5.27778 5.77778 5.88889 5.20833 6.66667H6.66667C6.90278 6.66667 7.10083 6.74667 7.26083 6.90667C7.42083 7.06667 7.50056 7.26444 7.5 7.5C7.49944 7.73556 7.41944 7.93361 7.26 8.09417C7.10056 8.25472 6.90278 8.33444 6.66667 8.33333H3.33333C3.09722 8.33333 2.89944 8.25333 2.74 8.09333C2.58056 7.93333 2.50056 7.73556 2.5 7.5V4.16667C2.5 3.93056 2.58 3.73278 2.74 3.57333C2.9 3.41389 3.09778 3.33389 3.33333 3.33333C3.56889 3.33278 3.76694 3.41278 3.9275 3.57333C4.08806 3.73389 4.16778 3.93167 4.16667 4.16667V5.29167C4.875 4.40278 5.73972 3.71528 6.76083 3.22917C7.78194 2.74306 8.86167 2.5 10 2.5C11.0417 2.5 12.0175 2.69806 12.9275 3.09417C13.8375 3.49028 14.6292 4.02472 15.3025 4.6975C15.9758 5.37028 16.5106 6.16194 16.9067 7.0725C17.3028 7.98306 17.5006 8.95889 17.5 10C17.4994 11.0411 17.3017 12.0169 16.9067 12.9275C16.5117 13.8381 15.9769 14.6297 15.3025 15.3025C14.6281 15.9753 13.8364 16.51 12.9275 16.9067C12.0186 17.3033 11.0428 17.5011 10 17.5ZM10.8333 9.66667L12.9167 11.75C13.0694 11.9028 13.1458 12.0972 13.1458 12.3333C13.1458 12.5694 13.0694 12.7639 12.9167 12.9167C12.7639 13.0694 12.5694 13.1458 12.3333 13.1458C12.0972 13.1458 11.9028 13.0694 11.75 12.9167L9.41667 10.5833C9.33333 10.5 9.27083 10.4064 9.22917 10.3025C9.1875 10.1986 9.16667 10.0908 9.16667 9.97917V6.66667C9.16667 6.43056 9.24667 6.23278 9.40667 6.07333C9.56667 5.91389 9.76444 5.83389 10 5.83333C10.2356 5.83278 10.4336 5.91278 10.5942 6.07333C10.7547 6.23389 10.8344 6.43167 10.8333 6.66667V9.66667Z" fill="#252C32"/>
                    </svg>
                </button>
            </div>
         </div>
         <div className="student_payment_left_bottom_content">
            <div className="student_payment_sub_tab">
               <nav className="navbar">
                 <ul className="navbar-nav">
                    {paymenttabs.map((tab)=>(
                        <li className='nav-item' key={tab.label}>
                            <NavLink 
                               to={tab.path}
        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
        end={tab.label !== 'Payments'}
                            >{tab.label}</NavLink>
                        </li>
                    ))}
                 </ul>
               </nav>
            </div>
            <div className="student_payment_sub_tab_content">
               <Routes>
                   <Route path="" element={<Navigate to="fee-payment" replace />} />
                   <Route path="fee-payment/*" element={<FeePayment />} />
                   <Route path="cancellation" element={<Cancellation />} />
                    <Route path="concession" element={<Concession />} />
                    <Route path="pocketmoneyissues" element={<PocketMoneyIssues />} />
                    <Route path="fee-installments" element={<FeeInstallments />} />
                    <Route path="refunds" element={<Refunds />} />
                    <Route path="akash-books" element={<AkashBooks />} />
                    <Route path="uniform" element={<Uniform />} />
                    <Route path="transfers" element={<Transfers />} />
               </Routes>
            </div>
         </div>
        </>
    )
}

export default Paymenttab;