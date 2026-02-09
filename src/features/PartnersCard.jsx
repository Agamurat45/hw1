import React from "react"
export default function PartnersCard({ image, altText }) {
    return (
        <div
            className="
                w-full h-[120px]
                flex items-center justify-center
                border border-[#ddd]
                shadow-[0_5px_15px_rgba(0,0,0,0.03)]
                bg-transparent
                transition-all duration-300

                max-[768px]:w-[150px]
                max-[768px]:h-[80px]

                max-[576px]:w-full
                max-[576px]:h-[120px]
            "
        >
            <div className="max-w-[80%] max-h-[80%] flex items-center justify-center">
                <img
                    src={image}
                    alt={altText || "Партнерский логотип"}
                    className="max-w-full max-h-full object-contain grayscale-[10%]"
                />
            </div>
        </div>
    )
}
