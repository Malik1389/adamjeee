import Link from "next/link"

export default function Home() {
  return (
    <div>


  <header className="bg-black bg-opacity-70 text-white py-6 shadow-lg animate__animated animate__fadeInDown">
    <div className="container mx-auto flex justify-between items-center px-6">
      <h1 className="text-3xl font-bold">Adamjee Coaching</h1>
      <nav className="space-x-6">
        <Link href="/" className="hover:text-blue-400 transition">Home</Link>
        <Link href="about" className="hover:text-blue-400 transition font-semibold text-blue-300">About</Link>
        <Link href="/" className="hover:text-blue-400 transition">Courses</Link>
        <Link href="contact" className="hover:text-blue-400 transition">Contact</Link>
      </nav>
    </div>
  </header>

  <section className="text-center py-20 animate__animated animate__fadeIn">
    <div className="bg-black bg-opacity-60 p-10 rounded-2xl inline-block">
      <h2 className="text-5xl text-white font-bold mb-6 animate__animated animate__fadeInUp">About Us</h2>
      <p className="text-xl text-gray-200 max-w-2xl mx-auto">Learn more about Adamjee Coaching, our history, vision, and mission to shape bright futures.</p>
    </div>
  </section>

  <section className="py-16 px-6 bg-white animate__animated animate__fadeInLeft">
    <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
      <img src="https://images.unsplash.com/photo-1529070538774-1843cb3265df?auto=format&fit=crop&w=900&q=80" alt="Coaching Image" className="rounded-xl shadow-lg hover:scale-105 transform transition duration-500"/>
      <div>
        <h3 className="text-4xl font-bold text-black mb-6">Our Story</h3>
        <p className="text-lg text-gray-700 leading-relaxed mb-4">
          Adamjee Coaching was established with a vision to empower students through quality education. For over 20 years, we have been a trusted name in Karachi, producing top achievers in board examinations and university entrance tests.
        </p>
        <p className="text-lg text-gray-700 leading-relaxed">
          Our team of expert teachers focuses not just on academics, but also on developing analytical, problem-solving, and critical thinking skills. With modern classrooms, digital learning support, and interactive teaching methods, Adamjee Coaching ensures that students stay ahead in this competitive era.
        </p>
      </div>
    </div>
  </section>

  <section className="py-16 px-6 bg-blue-100 animate__animated animate__fadeInRight">
    <div className="container mx-auto text-center">
      <h3 className="text-4xl font-bold text-black mb-10">Our Vision & Mission</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white p-8 rounded-xl shadow-lg hover:scale-105 transition duration-500">
          <h4 className="text-2xl font-semibold mb-4">Our Vision</h4>
          <p className="text-gray-600">
            To become the leading coaching institute in Pakistan recognized for academic excellence, innovation, and holistic student development.
          </p>
        </div>
        <div className="bg-white p-8 rounded-xl shadow-lg hover:scale-105 transition duration-500">
          <h4 className="text-2xl font-semibold mb-4">Our Mission</h4>
          <p className="text-gray-600">
            To provide students with quality education, discipline, and values that help them succeed not only in exams but also in life. We aim to nurture confidence and leadership skills in every student.
          </p>
        </div>
      </div>
    </div>
  </section>

  <section className="py-16 px-6 bg-white animate__animated animate__fadeInUp">
    <div className="container mx-auto text-center">
      <h3 className="text-4xl font-bold text-black mb-10">Why Choose Adamjee Coaching?</h3>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-6 bg-blue-50 rounded-xl shadow-md hover:shadow-2xl transition">
          <h4 className="text-xl font-semibold mb-2">🏆 Proven Track Record</h4>
          <p className="text-gray-600">Every year, our students secure top positions in board exams and university entry tests.</p>
        </div>
        <div className="p-6 bg-blue-50 rounded-xl shadow-md hover:shadow-2xl transition">
          <h4 className="text-xl font-semibold mb-2">👨‍🏫 Experienced Faculty</h4>
          <p className="text-gray-600">Our highly qualified teachers bring years of expertise and dedication to every classroom.</p>
        </div>
        <div className="p-6 bg-blue-50 rounded-xl shadow-md hover:shadow-2xl transition">
          <h4 className="text-xl font-semibold mb-2">📚 Modern Learning</h4>
          <p className="text-gray-600">We combine traditional teaching with digital tools and interactive learning techniques.</p>
        </div>
      </div>
    </div>
  </section>


  <footer className="bg-black text-white py-6 text-center animate__animated animate__fadeInUp">
    <p>&copy; 2025 Adamjee Coaching. All Rights Reserved.</p>
  </footer>
  </div>
  )
  }