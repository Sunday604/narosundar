import { data6,  } from "../pages/TopListData";


const Services = () => {
    return (
        <section className="bg-[url('./image/gallery/section-bg.jpg')] bg-cover bg-no-repeat bg-center py-10">
            <div className="md:flex items-center gap-15 justify-center py-20 
             ">
                    {data6.map((data) => {
                        const { id, img, text, message } = data;
                        return (
                            <div key={id} className="text-white text-center py-15 bg-black bg-center  p-5 rounded-3xl">
                                <div className="flex justify-center">
                                    <img src={img} alt={`Service ${id}`} className="" />
                                </div>
                                <h2 className="text-4xl">{text}</h2>
                                <p className="w-60">{message}</p>
                            </div>
                        );
                    })}
            </div>


        </section>
    );
};

export default Services;