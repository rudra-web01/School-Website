import React, { useState } from "react";
import Navbar1 from "@/shared/Navbar1";
import { useNavigate } from "react-router-dom";

const NewEnquiry = () => {
  const navigate = useNavigate();

  // State to manage form data
  const [formData, setFormData] = useState({
    school: "",
    grade: "",
    dob: "",
    fullName: "",
    fatherMobile: "",
    fatherName: "",
    fatherEmail: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission logic here, like sending the data to an API
    console.log(formData);
  };

  return (
    <div className="bg-cover bg-center" style={{ backgroundImage: `url('https://www.oakridge.in/wp-content/uploads/2024/06/First-Day-School-e1718272560628.jpg')` }}>
      <nav className="bg-[var(--color-optional)] shadow-md">
        <Navbar1 />
        <div className="w-full container mx-auto flex items-center justify-between p-6">
          {/* School Logo and Name */}
          <div className="flex items-center space-x-4">
            <img
              src="https://img.freepik.com/premium-vector/education-school-logo-design_586739-1335.jpg"
              alt="School Logo"
              className="h-10 w-10"
            />
            <span className="text-xl font-bold text-[var(--color-text-primary)]">
              Instils-TechTok4U
            </span>
          </div>
        </div>
      </nav>

      <div className="w-full flex justify-center py-16 px-6 bg-opacity-60 bg-[var(--color-optional)]">
        <div className="w-full max-w-3xl p-8 bg-[var(--color-optional)] shadow-lg rounded-lg">
          <h2 className="text-2xl font-bold text-[var(--color-primary)] mb-6 text-center">
            New Enquiry Form
          </h2>
          <form onSubmit={handleSubmit}>
            <div className="space-y-6">
              {/* School Details */}
              <div>
                <label htmlFor="school" className="block text-lg font-medium text-[var(--color-text-secondary)]">
                  School Name
                </label>
                <input
                  type="text"
                  id="school"
                  name="school"
                  value={formData.school}
                  onChange={handleChange}
                  placeholder="Enter school name"
                  className="mt-2 p-3 w-full border border-[var(--color-text-secondary)] bg-[var(--color-optional)] rounded-lg"
                  required
                />
              </div>

              {/* Grade */}
              <div>
                <label htmlFor="grade" className="block text-lg font-medium text-[var(--color-text-secondary)]">
                  Grade Seeking Admission
                </label>
                <input
                  type="text"
                  id="grade"
                  name="grade"
                  value={formData.grade}
                  onChange={handleChange}
                  className="mt-2 p-3 w-full border border-[var(--color-text-secondary)] bg-[var(--color-optional)] rounded-lg"
                  required
                />
              </div>

              {/* Date of Birth */}
              <div>
                <label htmlFor="dob" className="block text-lg font-medium text-[var(--color-text-secondary)]">
                  Date of Birth
                </label>
                <input
                  type="date"
                  id="dob"
                  name="dob"
                  value={formData.dob}
                  onChange={handleChange}
                  className="mt-2 p-3 w-full border border-[var(--color-text-secondary)] bg-[var(--color-secondary)] rounded-lg"
                  required
                />
              </div>

              {/* Student Full Name */}
              <div>
                <label htmlFor="fullName" className="block text-lg font-medium text-[var(--color-text-secondary)]">
                  Student's Full Name
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  placeholder="Enter Full Name"
                  className="mt-2 p-3 w-full border border-[var(--color-text-secondary)] bg-[var(--color-optional)] rounded-lg"
                  required
                />
              </div>

              {/* Father's Mobile */}
              <div>
                <label htmlFor="fatherMobile" className="block text-lg font-medium text-[var(--color-text-secondary)]">
                  Father's Mobile
                </label>
                <input
                  type="tel"
                  id="fatherMobile"
                  name="fatherMobile"
                  value={formData.fatherMobile}
                  onChange={handleChange}
                  placeholder= "0000000000"
                  className="mt-2 p-3 w-full border border-[var(--color-text-secondary)] bg-[var(--color-optional)] rounded-lg"
                  required
                />
              </div>

              {/* Father's Name */}
              <div>
                <label htmlFor="fatherName" className="block text-lg font-medium text-[var(--color-text-secondary)]">
                  Father's Name
                </label>
                <input
                  type="text"
                  id="fatherName"
                  name="fatherName"
                  value={formData.fatherName}
                  onChange={handleChange}
                  placeholder="Enter Father's name"
                  className="mt-2 p-3 w-full border border-[var(--color-text-secondary)] bg-[var(--color-optional)] rounded-lg"
                  required
                />
              </div>

              {/* Father's Email */}
              <div>
                <label htmlFor="fatherEmail" className="block text-lg font-medium text-[var(--color-text-secondary)]">
                  Father's Email
                </label>
                <input
                  type="email"
                  id="fatherEmail"
                  name="fatherEmail"
                  value={formData.fatherEmail}
                  onChange={handleChange}
                  placeholder="Enter Father's Email"
                  className="mt-2 p-3 w-full border border-[var(--color-text-secondary)] bg-[var(--color-optional)] rounded-lg"
                  required
                />
              </div>

              {/* Submit Button */}
              <div className="text-center mt-6">
                <button
                  type="submit"
                  className="px-6 py-3 text-[var(--color-optional)] bg-[var(--color-primary)] rounded-full hover:bg-[var(--color-secondary)] transition duration-300"
                >
                  Submit Enquiry
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Footer Section */}
      <div className="bg-[var(--color-primary)] text-[var(--color-optional)] py-4">
        <div className="w-full container mx-auto text-center">
          <p className="text-sm">
            &copy; {new Date().getFullYear()} Instils-TechTok4U. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
};

export default NewEnquiry;