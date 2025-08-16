function Publication() {
   return (
     <div className="bg-gray-100 text-gray-900 min-h-screen">
       {/* Intro Section */}
       <div className="flex justify-center items-center bg-gray-200 shadow-lg rounded-lg p-6 max-w-full">
         <img
           src="images/image.png" // Replace with the actual photo URL or path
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

       {/* Journal Publication Section */}
       <div className="p-6">
         <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-6">
           Journal Publications
         </h2>
         <ul className="list-disc list-inside text-gray-700 space-y-6">
           <li>
             <strong>Authors:</strong> J. S. Rana and S. Jit <br />
             <strong>Title:</strong> A Low-Cost Solution Processed PTB7 based
             MSM Visible Photodetector. <br />
             <strong>Publication:</strong> IEEE Transactions on Electron Devices
             (2024). <br />
             <strong>DOI:</strong>{" "}
             <a
               href="https://doi.org/10.1109/TED.2023.3344547"
               className="text-blue-600 hover:underline"
             >
               https://doi.org/10.1109/TED.2023.3344547
             </a>
           </li>
           <li>
             <strong>Authors:</strong> Ashutosh Kumar Dikshit, Srinivasa Rao
             Pathipati, J. S. Rana and S. Jit <br />
             <strong>Title:</strong> Two-Dimensional Perovskite
             Nanoplatelets-Based Photodetectors for UV Light Detection. <br />
             <strong>Publication:</strong> IEEE Transactions on Electron Devices
             (2023). <br />
             <strong>DOI:</strong>{" "}
             <a
               href="https://doi.org/10.1109/TED.2023.3312228"
               className="text-blue-600 hover:underline"
             >
               https://doi.org/10.1109/TED.2023.3312228
             </a>
           </li>
           <li>
             <strong>Authors:</strong> J. S. Rana, S. Das and S. Jit <br />
             <strong>Title:</strong> Highly Responsive Al/PTB7/Si/Al Vertical
             Structure Based White Light Photodetector using FTM Method. <br />
             <strong>Publication:</strong> IEEE Photonics Technology Letters
             (2023). <br />
             <strong>DOI:</strong>{" "}
             <a
               href="https://doi.org/10.1109/LPT.2023.3277030"
               className="text-blue-600 hover:underline"
             >
               https://doi.org/10.1109/LPT.2023.3277030
             </a>
           </li>
           <li>
             <strong>Authors:</strong> U. Sharma, J. S. Rana, C. Kumar, M. S.
             Pradeep Kumar, M. I. Ahmad, S. Jit, and S. Das <br />
             <strong>Title:</strong> Visible light detection property of
             seamless two-dimensional MoS2–based metal-semiconductor-metal
             photodiodes fabricated on silicon substrates. <br />
             <strong>Publication:</strong> ELSEVIER - Materials Science in
             Semiconductor Processing (2022). <br />
             <strong>DOI:</strong>{" "}
             <a
               href="https://doi.org/10.1016/j.mssp.2022.106987"
               className="text-blue-600 hover:underline"
             >
               https://doi.org/10.1016/j.mssp.2022.106987
             </a>
           </li>
           <li>
             <strong>Authors:</strong> J. S. Rana, S. Das and S. Jit <br />
             <strong>Title:</strong> PTB7 Decorated ZnO-Nanorod-Based
             Room-Temperature Ammonia Gas Sensor. <br />
             <strong>Publication:</strong> IEEE Sensors Journal (2022). <br />
             <strong>DOI:</strong>{" "}
             <a
               href="https://doi.org/10.1109/JSEN.2022.3213366"
               className="text-blue-600 hover:underline"
             >
               https://doi.org/10.1109/JSEN.2022.3213366
             </a>
           </li>
         </ul>
       </div>

       {/* Conference Publication Section */}
       <div className="p-6 bg-gray-200 rounded-lg shadow-md">
         <h2 className="text-4xl font-extrabold text-center text-gray-800 mb-6">
           Conference Publications
         </h2>
         <ul className="list-disc list-inside text-gray-700 space-y-6">
           <li>
             <strong>Authors:</strong> G. Pavan Kumar, M. R. Tripathy, J. S.
             Rana, H. Srivastava, S. Subrahmanya Tejesh and S. Jit <br />
             <strong>Title:</strong> A Deep Insight into Frequency and Voltage
             Variation Impact on Memristor Performance and Applications of
             Memristor-NMOS Hybrid Structure in the Digital Domain. <br />
             <strong>Publication:</strong> 28th International Symposium on VLSI
             Design and Test (VDAT), VDAT 2024, Technically Co-Sponsored By
             IEEE, at VIT, Vellore, India. [Scopus Indexed] 01-03 Sept. 2024,
             (Accepted for Publication).
           </li>
           <li>
             <strong>Authors:</strong> S. Chand, M. R. Tripathy, J. S. Rana and
             S. Jit <br />
             <strong>Title:</strong> Electrical-Performance Characteristics
             Prediction of Gate All Around Tunnel FET Using Machine Learning.{" "}
             <br />
             <strong>Publication:</strong> International Conference on
             Integrated Circuits, Communication, and Computing Systems, ICIC3S
             2024 - Proceedings, PP 527-531, Technically Co-Sponsored By IEEE,
             at IIIT Una, Himanchal Pradesh. [Scopus Indexed] 08-09 June 2024,
             Electronic ISBN: 979-8-3503-6408-8. <br />
             <strong>DOI:</strong>{" "}
             <a
               href="https://doi.org/10.1109/ICIC3S61846.2024.10603029"
               className="text-blue-600 hover:underline"
             >
               https://doi.org/10.1109/ICIC3S61846.2024.10603029
             </a>
           </li>
           <li>
             <strong>Authors:</strong> A. K. Dikshit, Kamal, A. K. Singh, J. S.
             Rana, R. K. Singh, N. Mukhrjee, and P. Chakrabarti <br />
             <strong>Title:</strong> Synthesis of Morphological-Variant ZnO
             nanostructures. <br />
             <strong>Publication:</strong> Proceedings of 3rd International
             Conference on 2019 Devices for Integrated Circuit, DevIC 2019, PP
             39-41, Technically Co-Sponsored By IEEE, at Kalyani, India. [Scopus
             Indexed] 23-24 March 2019, Electronic ISBN: 978-1-5386-6722-4.{" "}
             <br />
             <strong>DOI:</strong>{" "}
             <a
               href="https://doi.org/10.1109/DEVIC.2019.8783324"
               className="text-blue-600 hover:underline"
             >
               https://doi.org/10.1109/DEVIC.2019.8783324
             </a>
           </li>
           <li>
             <strong>Authors:</strong> A. K. Singh, A. K. Dikshit, B. Dixit, V.
             V. Kharche, Kamal, J. S. Rana, P. Chakrabarti, and A. Pandey <br />
             <strong>Title:</strong> A Proposed High-k Dielectric Based Thin
             Film Transistor for Next Generation Backplane Display Technology.{" "}
             <br />
             <strong>Publication:</strong> Proceedings of 3rd International
             Conference on 2019 Devices for Integrated Circuit, DevIC 2019, PP
             35-38, Technically Co-Sponsored By IEEE, at Kalyani, India. [Scopus
             Indexed] 23-24 March 2019, Electronic ISBN: 978-1-5386-6722-4.{" "}
             <br />
             <strong>DOI:</strong>{" "}
             <a
               href="https://doi.org/10.1109/DEVIC.2019.8783702"
               className="text-blue-600 hover:underline"
             >
               https://doi.org/10.1109/DEVIC.2019.8783702
             </a>
           </li>
         </ul>
       </div>
     </div>
   );
}

export default Publication;
