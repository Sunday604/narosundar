import { data2, data1 } from "../pages/AboutData";

const AboutOurStory = () => {
  return (
     <header className=" bg-white gap-10 md:flex p-15 ">
    <div>
        {
            data1.map((data)=>{
                const {id, icon, text} = data
                return(
                    
                     <div key={id} className="flex list-none ">
                        <img src={icon} alt={icon}/> <li className="pl-4 pt-2 text-xl col text-gray-500 ">{text}</li>
                    </div>
                    
                )
            })

        }
        </div>

        {
            data2.map((data2)=>{
                const {id, img} = data2
                return(
                    <div key={id}>
                        <img src={img} alt={img} className="w-200 md:pt-2"/>
                    </div>
                )
            })
        }

        <div>
            <h1 className="font-sans font-bold text-3xl pt-12 ">ABOUT OUR <br/>STORY</h1>
            <p className="py-10 ">There are many variations of passages of Lorem Ipsum available be the majority have suffered alteration in some form, by injected humour or randomised words.</p>
            <button className="px-5 py-3 text-red-500 border-2 capitalize font-bold hover:bg-red-600 hover:text-white">book now</button>
        </div>
    </header>
  );



    
};

export default AboutOurStory;