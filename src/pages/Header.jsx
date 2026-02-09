import React from "react"
import logo from '../images/Frame_85.png'
import search from '../images/Frame_217.png'

export default function Header() {
    return (
        <header className="py-[28px] border-b border-[#dddd]">
            <div
                className="
                    max-w-[1110px] w-[90%] mx-auto
                    flex justify-between items-center

                    max-[768px]:flex-col
                    max-[768px]:p-0
                    max-[768px]:border-b-0
                "
            >
                {/* logo + mobile search */}
                <div
                    className="
                        flex items-center

                        max-[768px]:w-full
                        max-[768px]:justify-center
                        max-[768px]:py-[11px]
                        max-[768px]:border-b
                        max-[768px]:border-[#dddd]
                        max-[768px]:gap-[400px]

                        max-[576px]:gap-[210px]
                    "
                >
                    <img src={logo} alt="logo" className="logo-img" />

                    {/* mobile search */}
                    <img
                        src={search}
                        alt="search"
                        className="
                            hidden
                            max-[768px]:block
                        "
                    />
                </div>

                {/* navigation */}
                <nav
                    className="
                        flex items-center
                        gap-[111px]
                        whitespace-nowrap

                        max-[576px]:gap-[50px]
                    "
                >
                    <li className="list-none">Продукция</li>
                    <li className="list-none">Материалы</li>
                    <li className="list-none">О нас</li>
                    <li className="list-none">Контакты</li>

                    {/* desktop search */}
                    <img
                        src={search}
                        alt="search"
                        className="
                            block
                            max-[768px]:hidden
                        "
                    />
                </nav>
            </div>
        </header>
    )
}
