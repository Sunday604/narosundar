import { useState } from "react";
import { data4 } from "../pages/TopListData";
import { data5 } from "../pages/TopListData";
import { IoIosArrowDropdown } from "react-icons/io";

const TopPrice2 = () => {
  const [isOpen, isMeunOpen] = useState(false)
  return (
    <section className="bg-white py-40">
      <div className=" gap-20 items-center justify-center md:flex">
        <div className="">
          <h1 className="text-4xl font-bold uppercase pb-5">All We Do for You</h1>
          <div className="flex bg-red-500 gap-70 py-6 text-2xl text-white px-1">
            <h1>For Hair </h1>
            <IoIosArrowDropdown onClick={() => isMeunOpen(!isOpen)} />
          </div>
          {data4.map((data) => {
            const { id, text, amount } = data;
            return (
              <div key={id} className={`flex justify-between ${isOpen ? "hidden" : "visible"}`}>

                <h2 className="text-2xl pt-10">{text}</h2>
                <p className="text-1.5xl pt-10 text-red-600">{amount}</p>
              </div>

            );
          })}
          <div className="flex bg-red-500 gap-70 py-6 text-2xl text-white px-1 mt-2">
            <h1>For Beard</h1>
            <IoIosArrowDropdown />
          </div>
        </div>

        <div>
          {data5.map((data) => {
            const { id, img } = data;
            return (
              <div key={id} className="">
                <img src={img} alt={`Image ${id}`} className="w-170" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default TopPrice2;