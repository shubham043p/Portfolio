function Contact() {
  return (
    <div className="bg-gray-800 text-white">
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

      {/* Contact Details Section */}
      <div className="p-6">
        <h2 className="text-2xl font-bold mb-4">Contact</h2>
        <p className="text-lg text-gray-300">
          <strong>Phone:</strong> 7599005008 <br />
          <strong>Email:</strong>{" "}
          <a
            href="mailto:jogendra.rana@iiitbhopal.ac.in"
            className="text-cyan-300 hover:underline"
          >
            jogendra.rana@iiitbhopal.ac.in
          </a>
        </p>
      </div>
    </div>
  );
}

export default Contact;
