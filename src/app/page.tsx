import Link from "next/link";

export default function Home() {
  return (
    <div>
      
  <header className="bg-black bg-opacity-70 text-white py-6 shadow-lg animate__animated animate__fadeInDown">
    <div className="container mx-auto flex justify-between items-center px-6">
      <h1 className="text-3xl font-bold">Adamjee Coaching</h1>
      <nav className="space-x-6">
        <Link href="about" className="hover:text-blue-400 transition">About</Link>
        <Link href="#courses" className="hover:text-blue-400 transition">Courses</Link>
        <Link href="#gallery" className="hover:text-blue-400 transition">Gallery</Link>
        <Link href="contact" className="hover:text-blue-400 transition">Contact</Link>
      </nav>
    </div>
  </header>

  <section className="text-center py-20 animate__animated animate__fadeIn">
    <div className="bg-black bg-opacity-60 p-10 rounded-2xl inline-block">
        <Link href="/">
      <h2 className="text-5xl text-white font-bold mb-6 animate__animated animate__bounceIn">Welcome to Adamjee Coaching</h2></Link>
      <p className="text-xl text-gray-200 max-w-2xl mx-auto">Where excellence meets education. Our mission is to provide students with quality education, advanced learning techniques, and a strong foundation for success.</p>
      <button className="mt-6 px-8 py-3 bg-blue-500 text-white rounded-full shadow-lg hover:bg-blue-600 animate__animated animate__pulse animate__infinite">Get Started</button>
    </div>
  </section>

  <section id="about" className="py-16 px-6 bg-white animate__animated animate__fadeInLeft">
    <div className="container mx-auto text-center">
      <h3 className="text-4xl font-bold text-black mb-6">About Us</h3>
      <p className="max-w-3xl mx-auto text-lg text-gray-700 leading-relaxed">
        Adamjee Coaching has been a pioneer in academic excellence for over two decades. With highly experienced faculty, modern facilities, and innovative teaching methodologies, we ensure that students not only excel in exams but also gain lifelong knowledge.
        Our coaching programs cover multiple disciplines including Science, Commerce, Arts, and Computer Studies. Every year, hundreds of our students achieve top positions across boards and universities.
      </p>
    </div>
  </section>


  <section id="courses" className="py-16 px-6 bg-blue-100 animate__animated animate__fadeInRight">
    <div className="container mx-auto text-center">
      <h3 className="text-4xl font-bold text-black mb-10">Our Courses</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="bg-white p-6 rounded-xl shadow-xl hover:scale-105 transform transition duration-500">
          <img src="science-word-theme_23-2148540555.jpg" alt="Science" className="mx-auto h-40"/>
          <h4 className="text-2xl font-semibold mt-4">Science Group</h4>
          <p className="text-gray-600 mt-2">Physics, Chemistry, Biology & Mathematics taught by experienced professors with modern labs.</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-xl hover:scale-105 transform transition duration-500">
          <img src="https://img.freepik.com/free-vector/business-finance-concept-illustration_114360-1180.jpg" alt="Commerce" className="mx-auto h-40"/>
          <h4 className="text-2xl font-semibold mt-4">Commerce Group</h4>
          <p className="text-gray-600 mt-2">Accounting, Business Studies, and Economics to prepare students for corporate success.</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-xl hover:scale-105 transform transition duration-500">
          <img src="https://img.freepik.com/free-vector/flat-illustration-computer-programmers_23-2148174335.jpg" alt="Computer" className="mx-auto h-40"/>
          <h4 className="text-2xl font-semibold mt-4">Computer Studies</h4>
          <p className="text-gray-600 mt-2">From basic IT to advanced programming, we help students master the digital world.</p>
        </div>
      </div>
    </div>
  </section>
  <section id="gallery" className="py-16 px-6 bg-white animate__animated animate__fadeInUp">
    <div className="container mx-auto text-center">
      <h3 className="text-4xl font-bold text-black mb-10">Gallery</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <img src="https://fungroupnames.com/wp-content/uploads/2024/05/names-for-science-groups-1024x576.jpg.webp" className="rounded-xl shadow-lg hover:scale-105 transform transition duration-500"/>
        <img src="https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&w=800&q=80" className="rounded-xl shadow-lg hover:scale-105 transform transition duration-500"/>
        <img src="mathematics-background-math-symbols-and-formulas-vector.jpg" className="rounded-xl shadow-lg hover:scale-105 transform transition duration-500"/>
      </div>
    </div>
  </section>

  <section id="contact" className="py-16 px-6 bg-blue-200 animate__animated animate__fadeIn">
    <div className="container mx-auto text-center">
      <h3 className="text-4xl font-bold text-black mb-6">Contact Us</h3>
      <p className="text-lg text-gray-800 mb-8">For admissions and inquiries, reach us at the following:</p>
      <div className="space-y-4">
        <p><strong>📍 Address:</strong> Adamjee Coaching Center, Karachi</p>
        <p><strong>📞 Phone:</strong> +92 300 1234567</p>
        <p><strong>✉️ Email:</strong> info@adamjeecoaching.com</p>
      </div>
    </div>
  </section>


  <footer className="bg-black text-white py-6 text-center animate__animated animate__fadeInUp">
    <p>&copy; 2025 Adamjee Coaching. All Rights Reserved.</p>
  </footer>
    </div>
  )
}