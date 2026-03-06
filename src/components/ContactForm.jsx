import React from 'react'

function ContactForm() { 
  return (
     <section id="Contact">
    <>
    <div className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-6">
        <h1 
  className="text-5xl font-bold text-[#20b2aa]" 
  style={{ fontFamily: "Baskerville Old Face" }}
>
  Contact
</h1>
        <span className="text-yellow-600">Please fill out this below to contact me:</span>
        <div className="flex flex-col items-center justify-center mt-5">
            <form action="https://getform.io/f/bgdlmeka" 
            method="POST"
            className="bg-slate-200 w-96 px-8 py-6 rounded-xl">
                <h1 className="text-xl text-black font-semibold mb-4">Send Your Message</h1>
                <div className="flex flex-col mb-4">
                    <lable className="block text-gray-700">Full Name:</lable>
                    <input
                    className="shadow rounded-lg appearance-none border py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    id="name"
                    name="name"
                    type="text"
                    placeholder="Enter your full name">
                    </input>
                </div>
                <div className="flex flex-col mb-4">
                    <lable className="block text-gray-700">Email Address:</lable>
                    <input className="shadow rounded-lg appearance-none border py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    id="name"
                    name="email"
                    type="text"
                    placeholder="Type your email address">
                    </input>
                </div>
                <div className="flex flex-col mb-4">
                    <lable className="block text-gray-700">Message:</lable>
                    <textarea className="shadow rounded-lg appearance-none border py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                    id="name"
                    name="message"
                    type="text"
                    placeholder="Type your message here"
                    />
                    </div>
                    <button type="submit" className="bg-black text-white rounded-xl px-3 py-2 hover:bg-slate-700 duration-300">Send</button>
                </form>
        </div>
    </div>
    </>
    </section>
  )
}

export default ContactForm