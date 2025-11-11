import { data7 } from "../pages/TopListData";

const Gallery = () => {
  return (
    <section className="py-10">
      <h1 className="text-3xl font-bold mb-6 text-center">GALLERY</h1>
      <div className="md:flex md:flex-wrap md:gap-2 justify-center"> 
        {data7.map(({ id, img }) => (
          <div key={id} className=" md:w-1/4 p-4">
            <img src={img} alt={`Image ${id}`} className=" h-auto object-cover rounded" />
          </div>
        ))}
      </div>
    </section>
  );
};

export default Gallery;