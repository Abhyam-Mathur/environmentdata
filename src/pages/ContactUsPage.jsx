import React from "react";

function ContactUsPage() {
  return (
    <section className="bg-white text-black py-16 md:py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main 2-Column Grid: Text/Form vs. Map */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* LEFT COLUMN: Header, Contact Info, and Form */}
          <div>
            {/* Header */}
            <p className="text-sm uppercase tracking-widest text-gray-700 mb-1">
              CONTACT US
            </p>
            <h2 className="text-6xl md:text-7xl font-serif font-light text-red-500 italic mb-10 leading-snug">
              We are just an <br />
              e-mail away
            </h2>

            {/* Contact Details */}
            <div className="space-y-6 mb-12 text-lg">
              {/* Address */}
              <div className="text-gray-800">
                <p>Sector A, Pocket A, 1022 Vasant</p>
                <p>Kunj, New Delhi - 110070</p>
              </div>

              {/* Phone and Email */}
              <div className="text-gray-800">
                <p>+91 98110 45015</p>
                <p>rig360media@gmail.com</p>
              </div>
            </div>

            {/* --- Contact Form --- */}
            <form className="space-y-10">
              {/* Name and Email in a Row (Stacked on mobile) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                {/* Name Field */}
                <div>
                  <input
                    type="text"
                    id="name"
                    placeholder="Name"
                    className="w-full text-black placeholder-gray-500 border-b border-gray-400 focus:border-red-500 focus:outline-none pb-2 text-lg bg-transparent"
                  />
                </div>

                {/* Email Field */}
                <div>
                  <input
                    type="email"
                    id="email"
                    placeholder="Email"
                    className="w-full text-black placeholder-gray-500 border-b border-gray-400 focus:border-red-500 focus:outline-none pb-2 text-lg bg-transparent"
                  />
                </div>
              </div>

              {/* Message Field */}
              <div>
                <textarea
                  id="message"
                  placeholder="Type your message here..."
                  rows="1"
                  className="w-full text-black placeholder-gray-500 border-b border-gray-400 focus:border-red-500 focus:outline-none pt-2 text-lg bg-transparent resize-none"
                />
              </div>

              {/* Submit Button */}
              <div>
                <button
                  type="submit"
                  className="w-full py-3 bg-red-500 text-white text-lg font-semibold uppercase tracking-wider rounded-md hover:bg-red-600 transition-colors"
                >
                  Submit
                </button>
              </div>
            </form>
          </div>

          {/* RIGHT COLUMN: Map Placeholder */}
          <div className="relative h-80 lg:h-full min-h-[400px]">
            <div className="absolute inset-0  flex items-center justify-center text-gray-500">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3282.0755057552165!2d77.16011367510372!3d28.517179389310332!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d1d2634e1de57%3A0xa10b56cc844ff79c!2sRIG360%20Media%20Pvt.%20Ltd.!5e1!3m2!1sen!2sin!4v1761904561845!5m2!1sen!2sin"
                width="600"
                height="450"
                // style="border:0;"
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ContactUsPage;
