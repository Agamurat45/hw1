import React from "react"
import PartnersCard from '../features/PartnersCard'
import logoHahnemuhle from '../images/Hahnemuhle_logo.svg'
import logoCanson from '../images/Canson_logo.svg'
import logoTalens from '../images/Royal_Talens_logo.svg'
import logoFabriano from '../images/Fabriano_logo.svg'

export default function Partners() {
    return (
        <section className="bg-[#EBEBEB] pt-[60px] pb-[90px]">
            <div className="max-w-[1110px] w-[90%] mx-auto">

                <div className="text-center mb-[40px]">
                </div>

                <div
                    className="
                        grid grid-cols-4 gap-[30px] place-items-center
                        max-[576px]:grid-cols-2
                    "
                >
                    <PartnersCard image={logoHahnemuhle} altText="Логотип Hahnemühle" />
                    <PartnersCard image={logoCanson} altText="Логотип Canson" />
                    <PartnersCard image={logoTalens} altText="Логотип Royal Talens" />
                    <PartnersCard image={logoFabriano} altText="Логотип Fabriano" />
                </div>

            </div>
        </section>
    )
}
