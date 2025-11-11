import img1 from '../image/icons/right-arrow.svg'
import img2 from '../image/gallery/about1.jpg'
import { FaHouse } from "react-icons/fa6";
import { MdOutlinePhoneAndroid } from "react-icons/md";
import { RiInboxLine } from "react-icons/ri";



export const data1 = [
    {
        id: 1, icon: img1, text: "Be the majority have suffered alteration in some form, by injected humour."
    },
      {
        id: 2, icon: img1, text: "Psum available be the majority have suffered alteration in some form, by injected humour."
    },
      {
        id: 3, icon: img1, text: "Available be the majority have suffered alteration in some form, by injected humour."
    },
      {
        id: 4, icon: img1, text: "Humour available be the majority have suffered alteration in some form, by injected."
    }
]

export const data2 = [
    {
        id: 1, img: img2
    }
]


export const data3 = [
  {    id: 1,
    icon: <FaHouse />,
    names: "Buttonwood, California.",
    text: "Rosemead, CA 91770",
  },
   {    id: 2,
    icon: <MdOutlinePhoneAndroid />,
    names: "+1 253 565 2365",
    text: "Mon to Fri 9am to 6pm",
  },
   {    id: 3,
    icon: <RiInboxLine />,
    names: "support@colorlib.com",
    text: "Send us your query anytime!",
  }
] 

