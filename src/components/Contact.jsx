
import { useState } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Send,
  MessageCircle,
} from "lucide-react";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Contact form submitted:", formData);

    setSubmitted(true);

    setFormData({
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <section className="bg-black text-white py-16">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <p className="text-orange-500 font-bold uppercase tracking-widest text-sm">
            We'd Love To Hear From You
          </p>

          <h1 className="text-4xl md:text-6xl font-black mt-4">
            Contact Us<span className="text-orange-500">.</span>
          </h1>

          <p className="text-gray-400 mt-4 max-w-xl">
            Have a question or need help? Send us a message.
            Our team would love to help.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-5 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          <div className="space-y-5">
            <div className="bg-white p-7 rounded-2xl border border-gray-100">
              <div className="bg-orange-100 text-orange-500 p-3 rounded-xl w-fit">
                <Mail size={24} />
              </div>
              <h3 className="font-bold text-xl mt-5">Email Us</h3>
              <p className="text-gray-500 mt-2">support@shoply.com</p>
            </div>

            <div className="bg-white p-7 rounded-2xl border border-gray-100">
              <div className="bg-orange-100 text-orange-500 p-3 rounded-xl w-fit">
                <Phone size={24} />
              </div>
              <h3 className="font-bold text-xl mt-5">Call Us</h3>
              <p className="text-gray-500 mt-2">+91 98765 43210</p>
            </div>

            <div className="bg-white p-7 rounded-2xl border border-gray-100">
              <div className="bg-orange-100 text-orange-500 p-3 rounded-xl w-fit">
                <MapPin size={24} />
              </div>
              <h3 className="font-bold text-xl mt-5">Visit Us</h3>
              <p className="text-gray-500 mt-2">Mumbai, Maharashtra, India</p>
            </div>
          </div>

          <div className="lg:col-span-2 bg-white p-6 md:p-10 rounded-2xl border border-gray-100 shadow-sm">
            <div className="flex items-center gap-3 mb-8">
              <MessageCircle className="text-orange-500" size={27} />
              <h2 className="text-2xl font-black">Send Us a Message</h2>
            </div>

            {submitted && (
              <div className="bg-green-50 text-green-700 p-4 rounded-xl mb-6">
                Thank you! Your message has been submitted successfully.
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block font-semibold text-sm mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Enter your name"
                    className="w-full border border-gray-200 rounded-xl p-4 outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-sm mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="Enter your email"
                    className="w-full border border-gray-200 rounded-xl p-4 outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label className="block font-semibold text-sm mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    pattern="[6-9][0-9]{9}"
                    title="Enter a valid 10-digit Indian mobile number"
                    placeholder="10-digit mobile number"
                    className="w-full border border-gray-200 rounded-xl p-4 outline-none focus:border-orange-500"
                  />
                </div>

                <div>
                  <label className="block font-semibold text-sm mb-2">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    placeholder="Enter subject"
                    className="w-full border border-gray-200 rounded-xl p-4 outline-none focus:border-orange-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-sm mb-2">
                  Your Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  placeholder="Write your message here..."
                  className="w-full border border-gray-200 rounded-xl p-4 outline-none focus:border-orange-500 resize-none"
                />
              </div>

              <button
                type="submit"
                className="flex items-center justify-center gap-3 bg-black text-white px-8 py-4 rounded-xl font-bold hover:bg-orange-500 transition"
              >
                Send Message
                <Send size={19} />
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Contact;
