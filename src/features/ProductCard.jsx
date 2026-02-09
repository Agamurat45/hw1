import React from "react"

export default function ProductCard({ image, title, count, description }) {
    return (
        <div className="flex flex-col">
            <div className="w-[255px] h-[180px]">
                <img src={image} alt={title} className="w-full h-full object-cover" />
            </div>

            <h3 className="text-[#666] text-[30px] mt-[20px]">{title}</h3>
            <p className="text-[#B5B5BD] text-[14px] my-[8px]">
                Тираж: от {count} штук
            </p>
            <p className="text-[#85859B] text-[18px] mb-[20px]">
                {description}
            </p>

            <button className="border px-4 py-2 w-fit">
                Подробнее
            </button>
        </div>
    )
}
