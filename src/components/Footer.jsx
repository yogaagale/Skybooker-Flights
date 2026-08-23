import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Footer.css';

const Footer = () => {
    // State to handle the active tab
    const [activeTab, setActiveTab] = useState('Popular Flight Routes');

    // Tab categories
    const tabs = [
        "Popular Flight Routes", 
        "Top Flight Routes", 
        "Trending Flight Routes", 
        "Airlines", 
        "Popular Airlines Routes"
    ];

    // Data for the routes based on the active tab
    const routeData = {
        "Popular Flight Routes": [
            "Pune to Kolkata Flights", "Patna to Bengaluru Flights", "Varanasi to Bengaluru Flights", "Jammu to Srinagar Flights", "Hyderabad to Tirupati Flights",
            "Mumbai to Ayodhya Flights", "Guwahati to Kolkata Flights", "Delhi to Navi Mumbai Flights", "Navi Mumbai to Delhi Flights", "Mumbai to Gorakhpur Flights",
            "Mumbai to Bagdogra Flights", "Mumbai to Kochi Flights", "New Delhi to Kochi Flights", "Kochi to New Delhi Flights", "Indore to New Delhi Flights",
            "Jaipur to Mumbai Flights", "Bhubaneswar to Bengaluru Flights", "Bengaluru to Gorakhpur Flights", "Bengaluru to Kochi Flights", "Ahmedabad to Kolkata Flights"
        ],
        "Top Flight Routes": [
            "Delhi to Mumbai Flights", "Mumbai to Delhi Flights", "Bangalore to Delhi Flights", "Delhi to Bangalore Flights", "Pune to Delhi Flights"
        ],
        "Trending Flight Routes": [
            "Delhi to Goa Flights", "Mumbai to Goa Flights", "Bangalore to Goa Flights", "Delhi to Srinagar Flights", "Hyderabad to Goa Flights"
        ],
        "Airlines": [
            "IndiGo Airlines", "Air India", "Vistara", "SpiceJet", "Akasa Air", "Air India Express"
        ],
        "Popular Airlines Routes": [
            "IndiGo Delhi to Mumbai", "Air India Mumbai to Delhi", "Vistara Bangalore to Delhi", "SpiceJet Delhi to Pune"
        ]
    };

    const importantLinks = [
        "Indigo Flight Status", "Air India Flight Status", "SpiceJet Flight Status", "Flight Status", "Student Flight Booking", "Senior Citizen Flight Booking", "Armed Forces Flight Booking", "Air India Express Flight Status", "International Flights",
        "Flights Offers", "Web Check-in Online", "Air India Express Web Check-in", "Air India Web Check-in", "SpiceJet Web Check-in", "Akasa Air Web Check-in", "Responsible Disclosure", "Indigo Web Check-in"
    ];

    return (
        <footer className="site-footer">
            <div className="footer-container">
                
                {/* Text Description */}
                <p className="footer-description">
                    sure to find a cheap flight that best suits your travel needs. You can also use SkyBooker to compare flight prices and book cheap air tickets. Book flights with top domestic airlines like: 
                   <span>
                    <a href="https://www.google.com/aclk?sa=L&pf=1&ai=DChsSEwiUobT6ovKSAxWRP3sHHdm9E5QYACICCAEQABoCdG0&co=1&ase=2&gclid=Cj0KCQiAtfXMBhDzARIsAJ0jp3DRZljgVKPxncUWtI3IXQKMTXJfyfbw_dyeO7JM4DF2Bx3rH66uOJUaApTcEALw_wcB&cid=CAAS0gHkaH8XDK2OkPO2IMxTf4ZLzPAXLEGO4pvTAx4lcygtL7hIt2wXcg6zQEyugUks3_QsaMNcoeOMrZlvO8b6JMKCIF7vLcv9-JR4Qf7XcvOW88HZez1dCyvns161UD8sQPoLhUd0_tP8D3QST5PbMKsE2qfmcvex2rxZNi-vW7bX7sCtplYtyedQtXuYRYkAuvdZrivwRuQTA1zT2wRLE_hFK2vErVfsY3i43a1h54M64YByw10t1dmDp_Y_Y9CLLqJuWu-JWR9pyHTbPKOv3kW6Ctg&cce=2&category=acrcp_v1_32&sig=AOD64_26PmHu4-UkYCUNjtTFTxlPY6q5og&q&nis=4&adurl=https://www.airindia.com/?utm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DAcquisition_Perform_SEM_Alltraveltype_India_BAU_Prospecting_Brand_Core_Allrout_Allsector_NullHaul_NullB_EM%26gad_source%3D1%26gad_campaignid%3D20459182687%26gbraid%3D0AAAAAqHPHpjtKaQbYzzw3nRgt-RbSvTHf%26gclid%3DCj0KCQiAtfXMBhDzARIsAJ0jp3DRZljgVKPxncUWtI3IXQKMTXJfyfbw_dyeO7JM4DF2Bx3rH66uOJUaApTcEALw_wcB&ved=2ahUKEwi41az6ovKSAxUHc_UHHSutAMwQ0Qx6BAgLEAE">Air India </a>,
                    <a href="https://www.google.com/aclk?sa=L&pf=1&ai=DChsSEwjd1e-DpfKSAxVRkdYIHYugGc4YACICCAEQABoCdGw&co=1&ase=2&gclid=Cj0KCQiAtfXMBhDzARIsAJ0jp3A4j2fcTwVbiZ0xfmvdx1aR9H4Lhs1x_TS19AJgtscNdcn3DeYHyUsaAvtCEALw_wcB&cid=CAAS9QHkaDrN8CVBgfT20HHKhjgdw_IAz_KLNfakGERgrLV1SIe4mH0wOeTXXPDOD6h-IHcPzRgIvNy8GdobdN_Kb6OC9bO8n3ExZe0pmRJgE7guhipCSmS76RgBiv7y9zwG3XeBo1l6k7ZDZ5ZDiZiDimReJ5cmdBVyKzE3a5R48_6BX5CWqCLDS4FkhgC54A6pJjue3XaOFXa05uwqzSpASSClT4IvogQ0TihJYXyyqbbYSNRE5e6TET9jk8-xqRiiJzFlx0jIYGlkOvOvOoRGswiBt76kSRXulA7YSr1hM9FY2yGuWVQUkQHFP5FyPUVVc29q8wLoYQ&cce=2&category=acrcp_v1_32&sig=AOD64_1T3yJDrZgCuL4-ttL1nC6tzjTd1g&q&nis=4&adurl=http://www.goindigo.in?utm_source%3Dgoogle%26utm_medium%3DConversion_CPC%26utm_campaign%3DBAU%7CGoogle%7CSearch_brand_domestic%7C17Januray2026%26cid%3DSearch%7CBrand%7CP%7CGoogle_BAU%7CDomestic%7CIndiGo%7CLowFares%7C17Januray2026%26s_kwcid%3DAL!12293!3!793275364739!b!!g!!indigo%26gad_source%3D1%26gad_campaignid%3D280704506%26gbraid%3D0AAAAAD-Uqxbp4iFlN4W7bc-O8P9Z9jhpw%26gclid%3DCj0KCQiAtfXMBhDzARIsAJ0jp3A4j2fcTwVbiZ0xfmvdx1aR9H4Lhs1x_TS19AJgtscNdcn3DeYHyUsaAvtCEALw_wcB&ved=2ahUKEwjP3-iDpfKSAxWlka8BHSXbI6AQ0Qx6BAgMEAE">Indigo Airlines</a>,
                    <a href="https://www.spicejet.com/">Spicejet</a>,
                    <a href="https://www.google.com/aclk?sa=L&pf=1&ai=DChsSEwjdvdPFpfKSAxUKXw8CHfYBO7AYACICCAEQABoCdGI&co=1&ase=2&gclid=Cj0KCQiAtfXMBhDzARIsAJ0jp3BymGQrdzGNe9o5g7NkwdakB345W0igqEaZD9FgaFmbbuTShV8gbRgaAnyrEALw_wcB&cid=CAAS0gHkaFgLJhpx1czpXV1KSH7HopI3IvK4Ee0KGpIkYqVR_mUqKGvDkAn7ic3LQ7EprmgOmm9Cf8svGl0kUkSxxt1ncLF-_QdEqCoXZs_Nhc3S0fZnySw4RrgBUkPvKXyge81_p8HNMHV9kD3AsWIOOwbEEbs1dv8Waz-VyGPk9xCJZw2Vva7LJdd0xnCIY2l0pLGga7qcdYtDg74GZUw9xq7miOij66YDpo6UNTEl6Zrhm8jhVDJ5oVVHesGIapA4EqA3WBP884MLcgXgrAASUwNlmYg&cce=2&category=acrcp_v1_32&sig=AOD64_2Cx3JTNUGJFQAW_zEbaXp3EPPB8w&q&nis=4&adurl=https://www.akasaair.com/offers/sign-up-and-fly-more-akasa-discount-code?utm_source%3Dgoogle%26utm_medium%3Dcpc%26utm_campaign%3DAkasa-Air-Performance-Dom-Google-Search-Brand-Core-Exact-IP%26utm_content%3DGeneral%26utm_term%3Dakasa%252Bair%26utm_affiliate%3Dd2ffaf7c-c899-414a-b878-431e591a8734%26medium%3DGoogle-Search%26campaign%3DAkasa-Air-Performance-Dom-Google-Search-Brand-Core-Exact-IP%26gad_source%3D1%26gad_campaignid%3D21161118396%26gbraid%3D0AAAAApJo3dlOqwkXYErGpLizPEoWc2l3S%26gclid%3DCj0KCQiAtfXMBhDzARIsAJ0jp3BymGQrdzGNe9o5g7NkwdakB345W0igqEaZD9FgaFmbbuTShV8gbRgaAnyrEALw_wcB&ved=2ahUKEwiT-MzFpfKSAxUvoK8BHXOoCKcQ0Qx6BAgQEAE">Akasa Air</a>,
                    <a href="https://www.airindiaexpress.com/home">Air-India express</a> and enjoy a hassle free trip experience.
                    </span>
                </p>

                {/* Tabs Navigation */}
                <div className="footer-tabs">
                    {tabs.map((tab) => (
                        <button 
                            key={tab} 
                            className={`tab-btn ${activeTab === tab ? 'active' : ''}`}
                            onClick={() => setActiveTab(tab)}
                        >
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Dynamic Links Grid based on Active Tab */}
                <div className="routes-grid">
                    {(routeData[activeTab] || []).map((route, index) => (
                        <Link to="#" key={index} className="footer-link">{route}</Link>
                    ))}
                </div>

                {/* Important Links Section */}
                <div className="important-links-section">
                    <h4 className="section-heading">Important Links</h4>
                    <div className="important-links-container">
                        {importantLinks.map((link, index) => (
                            <Link to="#" key={index} className="footer-link inline-link">{link}</Link>
                        ))}
                    </div>
                </div>
            </div>

            {/* Bottom Utility Bar */}
            <div className="footer-bottom">
                <div className="footer-container bottom-flex">
                    <span className="copyright">© 2026 Le Travenues Technology Ltd. India. All brands are trademarks of their respective owners.</span>
                    <ul className="utility-links">
                        <li><Link to="#">Privacy</Link></li>
                        <li><Link to="#">Terms of Use</Link></li>
                        <li><Link to="#">Careers</Link></li>
                        <li><Link to="#">Customer Service</Link></li>
                        <li><Link to="#">Advertise with us</Link></li>
                        <li><Link to="#">About Us</Link></li>
                        <li><Link to="#">Investor Relations</Link></li>
                        <li><Link to="#">CSR</Link></li>
                    </ul>
                </div>
            </div>
        </footer>
    );
};

export default Footer;