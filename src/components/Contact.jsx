import { useState } from "react";
import { data3 } from '../pages/AboutData.jsx'; // Adjust the import path as necessary

const Contact = () => {
  const [form, setForm] = useState({ name: "", email: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert(`Name: ${form.name}, Email: ${form.email}`);
  };

  return (
    <section className="flex gap-60 p-18 ">

      <div >

        <div>
          <h1 className="">Get in Touch</h1>
        </div>
        <form onSubmit={handleChange}>
          <textarea type="Message"
            name="message"
            placeholder="Your Message"
            value={form.name}
            onChange={handleChange}
            className="border px-77 py-18 mb-2">

          </textarea>
        </form>
        <br />
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={form.name}
            onChange={handleChange}
            className="border py-3 px-24 mb-2"
          />
          <input
            type="email"
            name="email"
            placeholder="Your Email"
            value={form.email}
            onChange={handleChange}
            className="border px-24 py-3 mb-2 ml-4"
          />

        </form>
        <br />
        <form onSubmit={handleChange}>
          <input
            type="subject"
            name="subject"
            placeholder="Your subject"
            value={form.name}
            onChange={handleChange}
            className="border px-75 py-3 mb-2"
          />

          <br />
          <button className="mt-2 border-red-600 py-3 px-10 capitalize text-lg  text-red-600 border-1 hover:bg-red-600 hover:text-white">send</button>
        </form>


      </div>




      <div>
        {data3.map((data) => {
          const { id, icon, names, text } = data;
          return (
            <div key={id} className="flex items-center mt-4">
              <div className="text-2xl text-red-600">{icon}</div>
              <div className="pl-4">
                <h3 className="text-lg font-semibold">{names}</h3>
                <p className="text-gray-500">{text}</p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};

export default Contact;