import Link from "next/link";

export default function Home() {
  return (
    <div>

  <header className="bg-black bg-opacity-70 text-white py-6 shadow-lg animate__animated animate__fadeInDown">
    <div className="container mx-auto flex justify-between items-center px-6">
      <h1 className="text-3xl font-bold">Adamjee Coaching</h1>
      <nav className="space-x-6">
        <Link href="/" className="hover:text-blue-400 transition">Home</Link>
        <Link href="about" className="hover:text-blue-400 transition">About</Link>
        <Link href="/" className="hover:text-blue-400 transition">Courses</Link>
        <Link href="contact" className="hover:text-blue-400 transition font-semibold text-blue-300">Contact</Link>
      </nav>
    </div>
  </header>

 
  <section className="text-center py-20 animate__animated animate__fadeIn">
    <div className="bg-black bg-opacity-60 p-10 rounded-2xl inline-block">
      <h2 className="text-5xl text-white font-bold mb-6 animate__animated animate__fadeInUp">Contact Us</h2>
      <p className="text-xl text-gray-200 max-w-2xl mx-auto">We’d love to hear from you. Reach out for admissions, inquiries, or any assistance.</p>
    </div>
  </section>


  <section className="py-16 px-6 bg-white animate__animated animate__fadeInLeft">
    <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-12">
      
     
      <div>
        <h3 className="text-4xl font-bold text-black mb-6">Get in Touch</h3>
        <p className="text-lg text-gray-700 mb-6">
          Adamjee Coaching is always open to help students and parents. Whether you want to know about our courses, admission process, or have any queries, feel free to connect with us. 
        </p>
        <ul className="space-y-4 text-lg">
          <li>📍 <strong>Address:</strong> Adamjee Coaching Center, Karachi</li>
          <li>📞 <strong>Phone:</strong> +92 300 1234567</li>
          <li>✉️ <strong>Email:</strong> info@adamjeecoaching.com</li>
          <li>🕑 <strong>Timings:</strong> Mon - Sat (9:00 AM - 8:00 PM)</li>
        </ul>
      </div>

     
      <div className="bg-blue-50 p-8 rounded-xl shadow-lg animate__animated animate__fadeInRight">
        <h4 className="text-2xl font-semibold mb-6">Send us a Message</h4>
        <form className="space-y-4">
          <input type="text" placeholder="Full Name" className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"/>
          <input type="email" placeholder="Email Address" className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"/>
          <textarea placeholder="Your Message" className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"></textarea>
          <button type="submit" className="w-full py-3 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition">Send Message</button>
        </form>
      </div>
    </div>
  </section>

  <section className="py-16 px-6 bg-blue-100 animate__animated animate__fadeInUp">
    <div className="container mx-auto text-center">
      <h3 className="text-4xl font-bold text-black mb-6">Find Us on Map</h3>
      <div className="rounded-xl overflow-hidden shadow-lg">
        <iframe className="w-full h-96" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3621.620934526137!2d67.03056131500289!3d24.867351384049056!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33f93f0c5f7a3%3A0x13b55f8b02ab73e9!2sAdamjee%20Government%20Science%20College!5e0!3m2!1sen!2s!4v1619280376505!5m2!1sen!2s" loading="lazy"></iframe>
      </div>
    </div>
  </section>

  <footer className="bg-black text-white py-6 text-center animate__animated animate__fadeInUp">
    <p>&copy; 2025 Adamjee Coaching. All Rights Reserved.</p>
  </footer>

    </div>
  )
}