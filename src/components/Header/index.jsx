import React from "react";
import logo from "../../assets/Logo.png";
import { Link } from "react-router-dom";

import instagramIcon from "../../assets/Logos/instagram.png";
import facebookIcon from "../../assets/Logos/facebook.png";
import whatsappIcon from "../../assets/Logos/whatsapp.png";

export default function Header() {
    return (
        <div className="header-container pt-12 p-4 md:pt-6 lg:p-12 bg-gray-100 text-white flex justify-between items-center shadow-lg">
            <img className="h-25 " src={logo} alt="Logo" />
            <div className="flex items-center gap-6 flex-col">
                <div className="gap-3 hidden md:flex">

                    <div>
                        <a href="https://www.instagram.com/escolabricks/" target="_blank" rel="noopener noreferrer" className="mr-4 ">
                            <img src={instagramIcon} alt="instagram icon" className="inline-block mr-2 h-8"/>
                        </a>
                    </div>
                    <div>
                        <a href="https://www.facebook.com/bricksbilingualschool/?locale=pt_BR" target="_blank" rel="noopener noreferrer" className="mr-4 ">
                            <img src={facebookIcon} alt="facebook icon" className="inline-block mr-2 h-8"/>
                        </a>
                    </div>
                    <div>
                        <a href="https://wa.me/5532988978184?text=Olá%2C%20gostaria%20de%20agendar%20uma%20visita!" target="_blank" rel="noopener noreferrer" className="mr-4 ">
                            <img src={whatsappIcon} alt="whatsapp icon" className="inline-block mr-2 h-8"/>
                        </a>
                    </div>
                </div>
                {/*<div>
                    <Link
                    to="/pre-matricula"
                    className="bg-blue-900 text-white px-12 py-2 rounded-md text-sm font-semibold hover:bg-blue-800"
                    >
                    Pré‑matrícula
                    </Link>
                </div>*/}

            </div>
        </div>
    )
}