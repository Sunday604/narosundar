import heroimg from "../image/hero/h1_hero1.jpg";
import scissor from "../image/icons/scissors.svg";




const Hero = ()  =>{
    return(
        <section className="md:flex md:h-[500px]">
            <div className="md:flex md:item-center md:justify-end w-full
            md:w-1/2 lg:w-2/5 md:pl-24 pl-8 pr-0 bg-primary text-white
            py-8 md:py-0">
                <div className="flex flex-col justify-center items-start pr-20">
                    <img src={scissor} alt="scissor" />
                    <h1 className="text-3x1 md:text-4xl ig:text-6x1 font-[900] font-chivo
                    upercase pr-12 my-4">
                        were the <br /> last of <br /> bread
                    </h1>
                    <p className="text-base sm:text-2x1 mb-4">
                        Achieve your Dream Style
                    </p>
                    <button className="text-white bg-secondary w-[200] h-[70px]
                    upercase font-bold text-base cursor-pointer hover:bg-white
                     hover:text-secondary transition duration-300 px-5
                     ">book now</button>
                </div>
            </div>
            <div className="hidden md:block md:w-1/2 lg:w-3/5 md:h-[500px]">
                <img src={heroimg} alt="hero image" className="object-cover
                w-full h-full" />
            </div>
        </section>
    )
 
}
export default Hero