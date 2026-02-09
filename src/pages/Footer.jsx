import React from "react"
import logo from '../images/Frame_85.png'
import facebook from '../images/Frame.svg'
import twitter from '../images/Frame (1).svg'
import insta from '../images/Frame (2).svg'
import youtube from '../images/Frame (3).svg'

export default function Footer() {
    return (
        <footer className="bg-[#4C5866] py-[25px]">
            <div className="max-w-[1110px] w-[90%] mx-auto flex justify-between items-center">
                
                <div>
                    <img
                        src={logo}
                        alt="logo"
                        className="h-[30px] w-auto brightness-200"
                    />
                </div>

                <div className="flex items-center gap-[30px]">
                    <img src={facebook} alt="facebook" className="w-[24px] h-[24px] cursor-pointer" />
                    <img src={twitter} alt="twitter" className="w-[24px] h-[24px] cursor-pointer" />
                    <img src={insta} alt="insta" className="w-[24px] h-[24px] cursor-pointer" />
                    <img src={youtube} alt="youtube" className="w-[24px] h-[24px] cursor-pointer" />
                </div>

            </div>
        </footer>
    )
}
