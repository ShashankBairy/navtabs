import "../App.css"
import { useState } from 'react';

const Studenttab = () =>{
      const[classTab, setClassTab] = useState({class9: false,class8:false,class7:false,more:false, selected:'Class 8'});
const classes = ['Class 1','Class 2','Class 3','Class 4','Class 5','Class 6','Class 7','Class 8','Class 9','Class 10',
    'Class 11','Class 12'];
  const toggleClassTab  =  (selectedClass) => {
    setClassTab({
      class9: false,
      class8: false,
      class7: false,
      more: false,
      selected: selectedClass
    });
  };

   const toggleDropdown = () => {
    setClassTab(prev => ({
      ...prev,
      more: !prev.more
    }));
  };
    return(
        <>
        <div>
            <div className='student_left_top_content'>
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
                      <p className='heading mb-0'>Student Information</p>
                      <p className='description mb-0'>Get All Students Details Regarding Fee Payment And More..</p>
                    </div>
                  </div>
                  <div className='student_profile_nav_tabs'>
                    <nav className='navbar'>
                      <ul className='navbar-nav'>
                        <li className='nav-item'>
                          <a
                            className={`nav-link ${classTab.selected === 'Class 9' ? 'active' : ''}`}
                            onClick={() => toggleClassTab('Class 9')}
                          >Class 9</a>
                        </li>
                        <li className='nav-item'>
                          <a
                            className={`nav-link ${classTab.selected === 'Class 8' ? 'active' : ''}`}
                            onClick={() => toggleClassTab('Class 8')}
                          >Class 8</a>
                        </li>
                        <li className='nav-item'>
                          <a
                            className={`nav-link ${classTab.selected === 'Class 7' ? 'active' : ''}`}
                            onClick={() => toggleClassTab('Class 7')}
                          >Class 7</a>
                        </li>
                        <li className='nav-item'>
                          <a
                            className={`nav-link dropdown-toggle ${classTab.more ? 'active' : ''}`}
                            onClick={toggleDropdown}
                          >More</a>
                          {classTab.more && (
                            <ul className='dropdown-menu show'>
                              {classes.map((c) => (
                                <li className='nav-item' key={c}>
                                  <a
                                    className={`dropdown-item ${classTab.selected === c ? 'active' : ''}`}
                                    onClick={() => toggleClassTab(c)}
                                  >
                                    {c}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          )}
                        </li>
                      </ul>
                    </nav>
                  </div>
                </div>
            <div className='student_left_content'>
                <h1>Student Profile Content</h1>
            </div>
        </div>
        </>
    )
}

export default Studenttab;