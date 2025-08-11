import { useState } from 'react';
import { NavLink, Routes, Route, Navigate,useLocation  } from 'react-router-dom';
import './App.css';
import Studenttab from './Components/Studenttab';
import Paymenttab from './Components/Paymenttab';

function Payments() {
  return <h1>This is for Payments tab</h1>;
}
function Transport() {
  return <h1>This is for Transport tab</h1>;
}
function Academics() {
  return <h1>This is for Academics tab</h1>;
}
function Alerts() {
  return <h1>This is for Alerts tab</h1>;
}
function History() {
  return <h1>This is for History tab</h1>;
}
function RoomAllotment() {
  return <h1>This is for Room Allotment tab</h1>;
}
function IssueForms() {
  return <h1>This is for Issue Forms tab</h1>;
}
function Certificates() {
  return <h1>This is for Certificates tab</h1>;
}


function App() {
    const location = useLocation(); 

  const [activeTab, setActiveTab] = useState('Student Profile');
  const tabs = [
    { label: 'Student Profile', path: '/student-profile' },
    { label: 'Payments',        path: '/payments' },
    { label: 'Transport',       path: '/transport' },
    { label: 'Academics',       path: '/academics' },
    { label: 'Alerts',          path: '/alerts' },
    { label: 'History',         path: '/history' },
    { label: 'Room Allotment',  path: '/room-allotment' },
    { label: 'Issue Forms',     path: '/issue-forms' },
    { label: 'Certificates',    path: '/certificates' },
  ];

  

  return (
    <div className="App">
      <header></header>
      <div className='app_body'>
        <aside></aside>
        <main>
          <div className='student_profile_card'></div>
          <div className='student_content'>
            <div className='student_left_content'>
               <div className='student_nav_tabs'>
                <nav className='navbar'>
                   <ul className='navbar-nav'>
                     {tabs.map((tab) => (
                      <li className='nav-item' key={tab}>
                        <NavLink
        to={tab.path}
        className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
        end={tab.label !== 'Payments'}
      >
        {tab.label}
      </NavLink>
                      </li>
                    ))}
                   </ul>
                </nav>
               </div>
               <div className='student_nav_content'>
                     <Routes>
                  <Route path="/" element={<Navigate to="/student-profile" replace />} />
                  <Route path="/student-profile" element={<Studenttab />} />
                  <Route path="/payments/*"        element={<Paymenttab />} />
                  <Route path="/transport"       element={<Transport />} />
                  <Route path="/academics"       element={<Academics />} />
                  <Route path="/alerts"          element={<Alerts />} />
                  <Route path="/history"         element={<History />} />
                  <Route path="/room-allotment"  element={<RoomAllotment />} />
                  <Route path="/issue-forms"     element={<IssueForms />} />
                  <Route path="/certificates"    element={<Certificates />} />
                </Routes>

               </div>
            </div>
            <div className='student_right_content'>
              <h1>Hello</h1>
              <h1>Hello</h1>
              <h1>Hello</h1>
              <h1>Hello</h1>
              <h1>Hello</h1>
              <h1>Hello</h1>
              <h1>Hello</h1>
              <h1>Hello</h1>
              <h1>Hello</h1>
              <h1>Hello</h1>
              <h1>Hello</h1>
              <h1>Hello</h1>
              <h1>Hello</h1>
              <h1>Hello</h1>
              <h1>Hello</h1>
              <h1>Hello</h1>
              <h1>Hello</h1>
              <h1>Hello</h1>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;
