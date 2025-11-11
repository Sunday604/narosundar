import { data, data2, data3 } from '../pages/TopListData.jsx';

export const TopPrice = () => {
  return (
    <section className="bg-white md:flex gap-20  ">
      <div>
        <div className="flex">
          {data.map((data) => {
            const { id, img } = data;
            return (
              <div key={id} className="">
                <img src={img} alt={`Image ${id}`} className="" />
              </div>
            );
          })}
        </div>

        <div className="flex ">
          {data2.map((data) => {
            const { id, img } = data;
            return (
              <div key={id} className="">
                <img src={img} alt={`Image ${id}`} className="
                " />
              </div>
            );
          })}
        </div>
      </div>

      <div className="p-3">
        <h1 className="text-5xl font-bold uppercase pt-15 pb-5 ">OUR Top Price</h1>
        <hr className='text-gray-500' />
        {data3.map((data) => {
          const { id, text, amount } = data;
          return (
            <div key={id} className="flex justify-between ">
              <h2 className="text-2xl pt-10">{text}</h2>
              <hr className='text-gray-500' />
              <p className="text-1.5xl pt-10 text-red-600">{amount}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default TopPrice;