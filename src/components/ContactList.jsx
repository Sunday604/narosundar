import { data8 } from "../pages/TopListData";

const ContactList = () => {
    return (
        <section className="px-12 md:px-70 py-5 ">
           
                <h1 className="text-2xl font-bold mb-8 text-center uppercase py-5">Customers Say About Us</h1>
                <div className="md:flex justify-between border-1 border-gray-200">
                    {data8.map((item) => {
                        const { id, star, text, img, name } = item;
                        return (
                            <div key={id} className="bg-white w-70 p-4 ">

                                <div className=" flex text-red-500 items-center py-3">{star}</div>


                                <p className="text-gray-700">{text}</p>

                                <div className="flex items-center mt-4">
                                    <img src={img} alt={name} className="w-12 h-12 rounded-full mr-4" />
                                    <p className="">{name}</p>
                                </div>
                            </div>
                        );
                    })}
                </div>
            
        </section>
    );
};

export default ContactList;