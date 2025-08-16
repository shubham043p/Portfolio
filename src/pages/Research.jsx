function Research() {
  return (
    <div className="bg-[#F5F5F5] text-gray-900 min-h-screen">
      {/* Intro Section */}
      <div className="flex justify-center items-center bg-[#EEEEEE] shadow-lg rounded-lg p-6 max-w-full">
        <img
          src="images/image.png" // Replace with the actual photo URL or path
          alt="Profile"
          className="w-40 h-40 rounded-full object-cover mb-4 md:mb-0 md:mr-6"
        />
        <div className="text-center md:text-left">
          <h1 className="text-3xl font-bold mb-2 text-gray-800">
            Assistant Professor
          </h1>
          <p className="text-lg text-gray-600">
            Department of Electronics and Communication Engineering, <br />
            Indian Institute of Information Technology Bhopal (IIITB), <br />
            Bhopal, 462003 India
          </p>
        </div>
      </div>

      {/* Research Section */}
      <div className="p-6">
        <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-6">
          Research
        </h2>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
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

export default Research;
