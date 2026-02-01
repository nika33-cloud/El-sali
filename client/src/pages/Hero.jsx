import React from "react";
import bg1 from "../assets/bg2.jpg";
import res from "../assets/5.jpg";
import off from "../assets/3.jpg";
import deep from "../assets/2.jpg";
import form1 from "../assets/form1.jpg";
import form2 from "../assets/form2.jpg";
import form3 from "../assets/form3.jpg";
import test from "../assets/test.png";

const Hero = () => {
  return (
    <>
      <div
        className="relative bg-cover  bg-center py-80 px-5"
        style={{ backgroundImage: `url(${bg1})` }}
      >
        <div className="absolute inset-0 bg-black/40 py-50 px-5">
          <h1 className="md:text-4xl text-2xl font-bold mb-5 text-[#ffffff]">
            Professional Cleaning <br /> Services You Trust
          </h1>
          <p className="md:text-2xl text-xl text-[#ffffff] mb-5">
            Experience the difference with El Sali's expert cleaning services.{" "}
            <br />
            We bring sparkle and shine to your home or office with eco- <br />{" "}
            friendly products and meticulous attention to detail.
          </p>
          <button className="bg-[#1F2933] text-white rounded-2xl py-3 px-5">
            Get Started
          </button>
        </div>
      </div>

      <div className="md:p-10 p-3" id="#services">
        <h1 className="md:text-3xl text-2xl font-bold text-center">Our Services</h1>
        <section className="grid md:grid-cols-3 grid-cols-1 gap-6 mt-10">
          <div className="group relative h-105 rounded-2xl md:overflow-hidden">
            <img
              src={res}
              alt="Residential Cleaning"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-black/30 transition-all duration-500 group-hover:bg-black/60" />

            <div className="relative z-10 flex h-full flex-col justify-end p-6">
              <h3 className="text-2xl font-bold text-white">
                Residential Cleaning
              </h3>

              <p
                className="
        mt-3 text-sm text-gray-200
        opacity-0 translate-y-4
        transition-all duration-500
        group-hover:opacity-100 group-hover:translate-y-0
      "
              >
                Complete home cleaning services including dusting, vacuuming,
                mopping, and sanitizing all living spaces. Perfect for regular
                maintenance or deep cleaning.
              </p>
            </div>
          </div>

          <div className="group relative h-105 rounded-2xl overflow-hidden">
            <img
              src={off}
              alt="Office Cleaning"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-black/30 transition-all duration-500 group-hover:bg-black/60" />

            <div className="relative z-10 flex h-full flex-col justify-end p-6">
              <h3 className="text-2xl font-bold text-white">Commercial Cleaning</h3>

              <p
                className="
        mt-3 text-sm text-gray-200
        opacity-0 translate-y-4
        transition-all duration-500
        group-hover:opacity-100 group-hover:translate-y-0
      "
              >
                Professional commercial cleaning for offices, workspaces, and
                business facilities. We ensure a clean, healthy environment for
                your team and clients.
              </p>
            </div>
          </div>

          <div className="group relative h-105 rounded-2xl overflow-hidden">
            <img
              src={deep}
              alt="Deep Cleaning"
              className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />

            <div className="absolute inset-0 bg-black/30 transition-all duration-500 group-hover:bg-black/60" />

            <div className="relative z-10 flex h-full flex-col justify-end p-6">
              <h3 className="text-2xl font-bold text-white">Deep Cleaning</h3>

              <p
                className="
        mt-3 text-sm text-gray-200
        opacity-0 translate-y-4
        transition-all duration-500
        group-hover:opacity-100 group-hover:translate-y-0
      "
              >
                Intensive cleaning service that reaches every corner. Includes
                detailed cleaning of appliances, baseboards, windows, and
                hard-to-reach areas.
              </p>
            </div>
          </div>
        </section>
      </div>

      <div className="py-10 md:px-80 bg-gray-100" id="booking">
        <h1 className="text-center md:text-3xl text-2xl">Ready for a Spotless Space?</h1>
        <p className="text-center mb-5">
          Book your cleaning service in just a few clicks
        </p>

        <form className="form">
          <div className="form-grid">
            <div>
              <label>Full Name</label>
              <input name="fullName" placeholder="John Doe" />
            </div>

            <div>
              <label>Email</label>
              <input name="email" type="email" placeholder="john@example.com" />
            </div>

            <div>
              <label>Phone Number</label>
              <input name="phone" placeholder="+1 (555) 000-0000" />
            </div>

            <div>
              <label>Service Type</label>
              <select name="serviceType">
                <option value="">Select a service</option>
                <option value="cleaning">Cleaning</option>
                <option value="repair">Repair</option>
                <option value="consultation">Consultation</option>
              </select>
            </div>

            <div>
              <label>Preferred Date</label>
              <input name="date" type="date" />
            </div>

            <div>
              <label>Preferred Time</label>
              <select name="time">
                <option value="">Select a time</option>
                <option value="9am">9:00 AM</option>
                <option value="12pm">12:00 PM</option>
                <option value="3pm">3:00 PM</option>
              </select>
            </div>
          </div>

          <div>
            <label>Service Address</label>
            <input name="address" placeholder="123 Main St, City, State, ZIP" />
          </div>

          <div>
            <label>Additional Notes</label>
            <textarea
              name="notes"
              placeholder="Any special requirements or instructions..."
              maxLength={500}
            />
            <small>0 / 500 characters</small>
          </div>

          <button type="submit" className="submit-btn">
            Schedule Now →
          </button>
        </form>
{/* 
        <section className="md:flex justify-center mt-5 gap-10">
          <img className="w-50" src={form1} alt="" />
          <img className="w-50" src={form2} alt="" />
          <img className="w-50" src={form3} alt="" />
        </section>*/}
      </div>

      <div className="md:p-10 p-3" id="review">
        <h1 className="text-2xl text-center">(What Our Clients Say)</h1>
        <div className="grid md:grid-cols-3 md:p-12.5 p-5 justify-between gap-10">
          <article className="p-5 rounded-xl ring" id="#testimonials" >
            <div className="flex items-center gap-2">
              <img
                src={test}
                alt=""
                className="w-15 h-15 rounded-full object-cover mr-4"
              />
              <div>
                <h1>Sarah M.</h1>
                <p className="text-sm text-gray-600">London, UK</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-5">
              "We hired El Sali for a deep cleaning before moving into our new
              home. They exceeded our expectations! Every corner was spotless.
              The team was courteous and efficient."
            </p>
          </article>

          <article className="p-5 rounded-xl ring">
            <div className="flex items-center gap-2">
              <img
                src={test}
                alt=""
                className="w-15 h-15 rounded-full object-cover mr-4"
              />
              <div>
                <h1>Marcus T.</h1>
                <p className="text-sm text-gray-600">London, UK</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-5">
              "Best cleaning service we've ever used! They're reliable,
              affordable, and do an amazing job every single time. Our carpets
              look brand new after their carpet cleaning service."
            </p>
          </article>

          <article className="p-5 rounded-xl ring">
            <div className="flex items-center gap-2">
              <img
                src={test}
                alt=""
                className="w-15 h-15 rounded-full object-cover mr-4"
              />
              <div>
                <h1>Jessica L.</h1>
                <p className="text-sm text-gray-600">London, UK</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-5">
              "El Sali has been cleaning our home for over a year now, and we
              couldn't be happier. Their team is professional, thorough, and
              always on time. Our house has never looked better!"
            </p>
          </article>

          <article className="p-5 rounded-xl ring">
            <div className="flex items-center gap-2">
              <img
                src={test}
                alt=""
                className="w-15 h-15 rounded-full object-cover mr-4"
              />
              <div>
                <h1>David R.</h1>
                <p className="text-sm text-gray-600">London, UK</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-5">
              "Outstanding service! They transformed our office space
              completely. The attention to detail is remarkable, and they use
              eco-friendly products which is important to us. Highly recommend!"
            </p>
          </article>

          <article className="p-5 rounded-xl ring">
            <div className="flex items-center gap-2">
              <img
                src={test}
                alt=""
                className="w-15 h-15 rounded-full object-cover mr-4"
              />
              <div>
                <h1>Emily C.</h1>
                <p className="text-sm text-gray-600">London, UK</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-5">
              "We hired El Sali for a deep cleaning before moving into our new
              home. They exceeded our expectations! Every corner was spotless.
              The team was courteous and efficient."
            </p>
          </article>

          <article className="p-5 rounded-xl ring">
            <div className="flex items-center gap-2">
              <img
                src={test}
                alt=""
                className="w-15 h-15 rounded-full object-cover mr-4"
              />
              <div>
                <h1>Alex K.</h1>
                <p className="text-sm text-gray-600">London, UK</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 mt-5">
              "We hired El Sali for a deep cleaning before moving into our new
              home. They exceeded our expectations! Every corner was spotless.
              The team was courteous and efficient."
            </p>
          </article>
        </div>
      </div>

            <div id="contact" className="md:px-37.5 p-5">
        <div className="text-center mb-8" id="#contact">
          <h1 className="md:text-3xl text-xl font-bold text-gray-900 mb-2">
            Get In Touch
          </h1>
          <p className="text-gray-600">
            Have questions? We're here to help you succeed
          </p>
        </div>
        <div className="md:flex justify-between">
          <div>
            <h1 className="md:text-3xl text-xl font-bold text-gray-900 mb-6">
              Contact Information
            </h1>
            <article className="flex mb-10">
              <div className="mr-4 bg-blue-200 py-2 px-4 border-0 rounded-xl items-center">
                <svg className="fill-blue-600 w-7" viewBox="0 0 48 48">
                  <path d="M45,7H3a3,3,0,0,0-3,3V38a3,3,0,0,0,3,3H45a3,3,0,0,0,3-3V10A3,3,0,0,0,45,7Zm-.64,2L24,24.74,3.64,9ZM2,37.59V10.26L17.41,22.17ZM3.41,39,19,23.41l4.38,3.39a1,1,0,0,0,1.22,0L29,23.41,44.59,39ZM46,37.59,30.59,22.17,46,10.26Z" />
                </svg>
              </div>

              <div>
                <h1>Email Us</h1>
                <p>support@elsali</p>
              </div>
            </article>

            <article className="flex mb-10">
              <div className="mr-4 bg-green-200 py-2 px-4 border-0 rounded-xl items-center">
                <svg className="fill-green-600 w-7" viewBox="0 0 100 100">
                  <path d="M93.14,70.13,83,59.94a6.33,6.33,0,0,0-8.95,0L63.45,70.49,29.51,36.55,40.07,26a6.33,6.33,0,0,0,0-8.94L29.87,6.85a6.33,6.33,0,0,0-8.95,0L6.85,20.92l0,0A6.32,6.32,0,0,0,5,25.39v1.75H5c.17,5.15,2.49,11.73,6.75,19.08A117.51,117.51,0,0,0,30.25,69.75,117.65,117.65,0,0,0,53.68,88.19C61,92.45,67.58,94.78,72.74,95v0h1.87a6.31,6.31,0,0,0,4.45-1.83L93.15,79.08l0,0a6.33,6.33,0,0,0,0-8.93Zm-2,7L77.08,91.17a3.54,3.54,0,0,1-1.28.81,3.5,3.5,0,0,1-1.2.21H72.84C68.15,92,62,89.77,55.1,85.76a114.81,114.81,0,0,1-22.85-18,114.67,114.67,0,0,1-18-22.94c-4-6.94-6.22-13.08-6.37-17.77V25.39A3.51,3.51,0,0,1,8,24.2a3.57,3.57,0,0,1,.82-1.29L22.9,8.84a3.52,3.52,0,0,1,5,0L38.07,19a3.52,3.52,0,0,1,0,5L27.52,34.56l-2,2,2,2L61.46,72.48l2,2,2-2L76,61.93a3.51,3.51,0,0,1,5,0L91.16,72.12a3.52,3.52,0,0,1,0,5Z" />
                </svg>
              </div>

              <div>
                <h1>Call Us</h1>
                <p>+1 (555) 123-4567</p>
              </div>
            </article>

            <article className="flex mb-10">
              <div className="mr-4 bg-purple-200 py-2 px-4 border-0 rounded-xl items-center">
                <svg
                  className="fill-purple-600 w-7"
                  version="1.1"
                  viewBox="0 0 512 512"
                >
                  <path d="M256,32c-74,0-134.2,58.7-134.2,132.7c0,16.4,3.5,34.3,9.8,50.4l-0.1,0l0.6,1.2l0,0c0.5,1.1,1,2.2,1.5,3.3L256,480   l121.8-259.1l0.6-1.2c0.5-1.1,1.1-2.2,1.6-3.4l0.4-1.1c6.5-16.1,9.8-33.1,9.8-50.3C390.2,90.7,330,32,256,32z M365.1,209.4   l-0.2,0.5c-0.3,0.6-0.6,1.3-0.9,1.9l-1,2.1L256,441.3L148.9,213.9l-0.9-2c-0.3-0.6-0.6-1.2-0.8-1.8c-5.9-14.5-9.1-30.6-9.1-45.4   c0-65,52.9-116.5,118-116.5s118,51.4,118,116.5C374,179.9,371,194.9,365.1,209.4z" />
                  <path d="M256,96c-35.3,0-64,28.7-64,64s28.7,64,64,64s64-28.7,64-64S291.3,96,256,96z M256,206.9c-25.9,0-46.9-21-46.9-46.9   c0-25.9,21-46.9,46.9-46.9c25.9,0,46.9,21,46.9,46.9C302.9,185.9,281.9,206.9,256,206.9z" />
                </svg>
              </div>

              <div>
                <h1>Visit Us</h1>
                <p>123 Marketing Street London, UK 10001</p>
              </div>
            </article>

            <article className="flex">
              <div className="mr-4 bg-orange-200 py-2 px-4 border-0 rounded-xl items-center">
                <svg
                  className="fill-orange-600 w-7"
                  version="1.1"
                  viewBox="0 0 512 512"
                >
                  <g>
                    <path d="M256,48C141.1,48,48,141.1,48,256s93.1,208,208,208c114.9,0,208-93.1,208-208S370.9,48,256,48z M256,446.7   c-105.1,0-190.7-85.5-190.7-190.7c0-105.1,85.5-190.7,190.7-190.7c105.1,0,190.7,85.5,190.7,190.7   C446.7,361.1,361.1,446.7,256,446.7z" />
                    <polygon points="256,256 160,256 160,273.3 273.3,273.3 273.3,128 256,128  " />
                  </g>
                </svg>
              </div>

              <div>
                <h1>Bussiness Hours</h1>
                <p>
                  Monday - Friday: 9:00AM - 6:00PM, Saturday: 10:00AM - 4:00PM
                </p>
              </div>
            </article>
          </div>

          <div className="md:w-[40%] w-full md:mt-0 mt-20">
            <h1 className="md:text-3xl text-xl font-bold text-gray-900 mb-6">
              Send us a Message
            </h1>
            <form className="space-y-5">
              <div className="flex gap-4">
                <input
                  type="text"
                  placeholder="First Name"
                  className="border rounded-lg px-4 py-2 w-1/2 text-sm border-gray-300"
                />
                <input
                  type="text"
                  placeholder="Last Name"
                  className="border rounded-lg px-4 py-2 w-1/2 text-sm border-gray-300"
                />
              </div>

              <input
                type="email"
                placeholder="Email Address"
                className="border rounded-lg px-4 py-2 w-full text-sm border-gray-300"
              />
              <input
                type="password"
                placeholder="Password"
                className="border rounded-lg px-4 py-2 w-full text-sm border-gray-300"
              />
              <textarea
                type="text"
                placeholder="Tell us how we can help you..."
                className="border rounded-lg px-4 py-2 w-full h-37.5 m-0 text-sm border-gray-300"
              />
              <p className="text-sm text-gray-600">Maximum 500 characters</p>

              <select className="border rounded-lg px-4 py-2 w-full text-sm border-gray-300">
                <option>Select topic</option>
                <option>General Inquiry</option>
                <option>Technical Support</option>
                <option>Partnership Oppourtunities</option>
                <option>Feedback</option>
                <option>Feedback & Suggestions</option>
              </select>

              <div className="flex items-center gap-2">
                <input type="checkbox" />
                <span className="text-sm text-gray-400">
                  Subscribe to our newsletter for tips and
                  updates
                </span>
              </div>

              <button
                type="submit"
                className="w-full bg-blue-400 text-white py-2 rounded-lg hover:bg-blue-700"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Hero;
