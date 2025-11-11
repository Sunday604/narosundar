import img from '../image/gallery/instra4.jpg';

function BlogHeader() {
  return (
    <section className="md:flex md:h-[500px]">
      <div className="md:flex md:items-center md:justify-end w-full md:w-1/2 lg:w-2/5 md:pl-24 pl-8 pr-0 bg-primary text-white py-8 md:py-0">
        <div className="flex flex-col justify-center items-start pr-20">
          <h1 className="text-3xl md:text-4xl lg:text-6xl font-[900] font-chivo uppercase pr-12 my-4">
            BLOG
          </h1>
        </div>
      </div>
      <div className="hidden md:block md:w-1/2 lg:w-3/5 md:h-[500px]">
        <img src={img} alt="hero" className="object-cover w-full h-full" />
      </div>
    </section>
  );
}

export default BlogHeader;