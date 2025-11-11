import { FaUser } from "react-icons/fa";
import { FaComments } from "react-icons/fa";
import { data9 } from "../pages/TopListData";

const Blogsec = () => {
  return (
    <section >
        {
            data9.map((data9)=>{
                const {id, text, decsription, img } = data9;
                return(
                    <div key={id} className="md:px-75 py-15 text-center">
                    <div className="">
                        <div className="flex justify-center">
                        <img src={img} alt="img" className="flex justify-center"/>
                        </div>

                        <div className="bg-white shadow-black shadow-lg  w-sreen">
                        <div className="">
                            <h2 className="text-3xl font-bold font-sans py-4 hover:text-red-600"><a href="">{text}</a></h2>
                            <p className="text-xl py-5 px-5 text-justify">{decsription}</p>
                        </div>

                        <div className="flex gap-3 justify-center pb-4 ">
                        <div className="flex items-center gap-2 border-y-1 border-black hover:text-red-600">
                            <p><a href=""><FaUser /></a></p>
                            <p><a href=""> Travel, Lifestyle</a></p>
                        </div>

                        <div className="flex items-center gap-2 border-y-1 border-black hover:text-red-600 ">
                            <p ><a href=""><FaComments /></a></p>
                            <p><a href=" "> 03 Comments</a></p>
                        </div>
                    </div>
                    </div>
                    </div>
                    </div>
                )
            })
        }
    </section>
  )
}
export default Blogsec