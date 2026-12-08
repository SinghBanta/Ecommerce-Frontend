
import tab from "../../assets/tab-Photoroom.png";
import headphone from "../../assets/headphone-Photoroom.png";
import smartwatch from "../../assets/product-cat-4.webp";
import earbuds from "../../assets/product-cat-5.webp";
import speaker from "../../assets/banner-speaker.png"; 

const CategorySection = () => {

    

const categories = [
    {
        id: 1,
        name: "Mobile Tablets",
        image: tab
    },
    {
        id: 2,
        name: "Headphones",
        image: headphone
    },
    {
        id: 3,
        name: "Smart Watches",
        image: smartwatch
    },
    {
        id: 4,
        name: "Earbuds",
        image: earbuds
    },
    {
        id: 5,
        name: "Speakers",
        image: speaker
    }
];

    return (
        <section className='font-dm w-full py-20'>
            <div className='max-w-7xl w-full mx-auto lg:px-8 px-4'>

                {/* Category Grid */}
                <div className='grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4 pt-10'>

                    {categories.map((category) => (
                        <div
                            key={category.id}
                            className="w-full flex flex-col items-center justify-center gap-6"
                        >

                            {/* Circular Background */}
                            <div className="image-product w-40 h-40 md:w-48 md:h-48 lg:w-50 lg:h-50 rounded-full bg-[#f569001a] flex items-center justify-center overflow-hidden">

                                <img
                                    src={category.image}
                                    alt={category.name}
                                    className="w-2/4 h-2/4 object-contain"
                                />
                            </div>

                            <h3 className="text-xl font-semibold text-center text-[#3C3C3C]">
                                {category.name}
                            </h3>

                        </div>
                    ))}

                </div>
            </div>
        </section>
    )
}

export default CategorySection;
