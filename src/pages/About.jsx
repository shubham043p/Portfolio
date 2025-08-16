function About() {
  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId).scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="bg-gray-100 text-gray-900 min-h-screen">
      {/* Intro Section */}
      <div className="flex justify-center items-center bg-gray-200 shadow-lg rounded-lg p-6 max-w-full">
        <img
          src="images/image.png"
          alt="Profile"
          className="w-40 h-40 rounded-full object-cover mb-4 md:mb-0 md:mr-6 border-4 border-gray-400"
        />
        <div className="text-center md:text-left">
          <h1 className="text-3xl font-bold mb-2 text-gray-800">
            Assistant Professor
          </h1>
          <p className="text-lg text-gray-700">
            Department of Electronics and Communication Engineering, <br />
            Indian Institute of Information Technology Bhopal (IIITB), <br />
            Bhopal, 462003 India
          </p>
        </div>
      </div>

      {/* Qualification Section */}
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Qualification</h2>
        <ul className="list-disc list-inside text-gray-700">
          <li>
            Ph.D in Microelectronics Engineering, IIT (BHU) Varanasi, Uttar
            Pradesh, India (2024)
          </li>
          <li>
            M. Tech in Digital Techniques and Instrumentation, IIT (BHU)
            Varanasi, Uttar Pradesh, India (2018)
          </li>
          <li>
            B. Tech in Electronics and Comm. Engineering, Dr. A.P.J. Abdul Kalam
            Technical University (UPTU), Uttar Pradesh, India (2014)
          </li>
        </ul>
      </div>

      {/* Experience Section */}
      <div className="p-6 bg-gray-200 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Experience</h2>
        <ul className="list-disc list-inside text-gray-700">
          <li>
            September 2024 to Present – Assistant Professor, Department of ECE,
            IIIT Bhopal
          </li>
          <li>
            June 2024 to August 2024 - Assistant Professor, Department of ECE,
            SRM University – AP, Amravati, Andhra Pradesh
          </li>
        </ul>
      </div>

      {/* Teaching Section */}
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Teaching</h2>
        <ul className="list-disc list-inside text-gray-700">
          <li>
            Professional Communication Theory and Lab in 1st year B. Tech. ECE
          </li>
          <li>
            Professional Communication Theory and Lab in 1st year B. Tech. CSE
            (CPS) and CSE (CS)
          </li>
        </ul>
      </div>

      {/* Research Section */}
      <div id="research" className="p-6 bg-gray-200 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Research</h2>
        <ul className="list-disc list-inside text-gray-700">
          <li>Thin Film Devices Fabrication and Characterizations</li>
          <li>Optoelectronic Devices</li>
          <li>Gas Sensors</li>
          <li>Organic, 2D, and Perovskite Material based Devices</li>
          <li>Modelling and Simulation of Advanced Semiconductor Devices</li>
        </ul>
      </div>
    </div>
  );
}
export default About;
