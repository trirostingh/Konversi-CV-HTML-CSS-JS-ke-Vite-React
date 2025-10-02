import { Mail, Phone, MapPin, GraduationCap, Code, User } from "lucide-react";

export default function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex items-center justify-center p-6">
      <div className="bg-white shadow-2xl rounded-2xl max-w-4xl w-full grid grid-cols-1 md:grid-cols-3 overflow-hidden">
        
        {/* Left Sidebar */}
        <div className="bg-indigo-600 text-white p-6 flex flex-col items-center">
          <img
            src="/public/Tanti_foto.jpg"
            alt="Profile"
            className="w-32 h-32 object-cover rounded-full border-4 border-white shadow-lg"
          />
          <h1 className="mt-4 text-2xl font-bold">Tri Rostinati</h1>
          <p className="text-indigo-200">Fullstack Web Developer</p>

          {/* Contact */}
          <div className="mt-6 space-y-3 text-sm w-full">
            <div className="flex items-center gap-2">
              <Mail size={16} /> <span>trirostingy@gmail.com</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone size={16} /> <span>+62 895 3921 60450</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={16} /> <span>Jakarta, Indonesia</span>
            </div>
          </div>
        </div>

        {/* Right Content */}
        <div className="col-span-2 p-8 space-y-8">
          {/* Summary */}
          <section>
            <h2 className="flex items-center gap-2 text-xl font-bold text-indigo-700 mb-2">
              <User size={20} /> Summary
            </h2>
            <p className="text-gray-700 leading-relaxed">
              Passionate web developer with experience in building modern web
              applications using React, Vite, and Tailwind CSS. Skilled in
              creating responsive and user-friendly designs with clean code.
            </p>
          </section>

          {/* Education */}
          <section>
            <h2 className="flex items-center gap-2 text-xl font-bold text-indigo-700 mb-2">
              <GraduationCap size={20} /> Education
            </h2>
            <ul className="list-disc list-inside text-gray-700 space-y-1">
              <li>Bachelor of Computer Science - Gunadarma  (1996)</li>
              <li>Master of Computer Science - Binus  (2018)</li>
              <li>Fullstack Web Development Bootcamp - Sinau Academy (2025)</li>
            </ul>
          </section>

          {/* Skills */}
          <section>
            <h2 className="flex items-center gap-2 text-xl font-bold text-indigo-700 mb-2">
              <Code size={20} /> Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {["React", "Vite", "Tailwind CSS", "Node.js", "Git", "REST API"].map(
                (skill) => (
                  <span
                    key={skill}
                    className="bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-sm font-medium"
                  >
                    {skill}
                  </span>
                )
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}

