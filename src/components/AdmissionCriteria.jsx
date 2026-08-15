import Banner from '@/shared/Banner';
import Navbar1 from '@/shared/Navbar1';
import Navbar2 from '@/shared/Navbar2';
import React from 'react';
import { Button } from './ui/button';
import Statistics from './Statistics';
import Footer from '@/shared/Footer';

const AdmissionCriteria = () => {
  return (
    <div>
      <Navbar1 />
      <Navbar2 />

      {/* Background Image */}
      <img
        src="https://prudenceschools.com/wap/uploads/IMG-20241029-WA0100.jpg"
        alt="Awards Logo"
        className="w-full h-[550px] object-cover"
      />

      {/* Banner */}
      <Banner />

      {/* Admission Criteria Section */}
      <div className="w-full bg-[var(--color-optional)] relative py-16 px-6">
        <div className="pt-12">
          {/* Heading */}
          <h1
            className="flex text-2xl font-bold space-x-2"
            style={{ color: "var(--color-text-optional2)" }}
          >
            SPLIT VALLEY HIGH SCHOOL{" "}
            <div 
              className="w-24 h-[2px] bg-[var(--color-primary)] mt-4 ml-4"
            ></div>
          </h1>

          {/* Admission Details */}
          <h2 className="text-xl font-bold text-[var(--color-text-secondary)] mt-4">
            Admission Policy for Academic Session 2025-26 <br />
            <span className="text-sm text-[var(--color-text-secondary)]">School Id No. 1411252</span>
          </h2>

          {/* Total No. of Seats */}
          <h2 className="text-lg font-bold text-[var(--color-text-secondary)] mt-6">
            1. Total No. of seats declared: <span className="text-[var(--color-primary)]">120</span> (Pre-School Class)
          </h2>

          {/* Division of Seats */}
          <h2 className="text-lg font-bold text-[var(--color-text-secondary)] mt-6">2. Division of Seats:</h2>
          <div className="overflow-x-auto mt-2">
            <table className="w-full border text-[var(--color-text-secondary)] border-[var(--color-text-secondary)]">
              <thead>
                <tr className="bg-[var(--color-text-optional)]">
                  <th className="border px-4 py-2">Category</th>
                  <th className="border px-4 py-2">Percentage</th>
                  <th className="border px-4 py-2">120</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border px-4 py-2">General</td>
                  <td className="border px-4 py-2">70%</td>
                  <td className="border px-4 py-2">80</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2">EWS/DG Category</td>
                  <td className="border px-4 py-2">25%</td>
                  <td className="border px-4 py-2">30</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2">STAFF QUOTA</td>
                  <td className="border px-4 py-2">5%</td>
                  <td className="border px-4 py-2">10</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Admission Criteria */}
          <h2 className="text-lg font-bold text-[var(--color-text-secondary)] mt-6">3. Admission Criteria:</h2>
          <div className="overflow-x-auto mt-2">
            <table className="w-full border border-[var(--color-text-secondary)] text-[var(--color-text-secondary)]">
              <thead>
                <tr className="bg-[var(--color-text-optional)]">
                  <th className="border px-4 py-2">S.No</th>
                  <th className="border px-4 py-2">Criteria</th>
                  <th className="border px-4 py-2">Points</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border px-4 py-2">1.</td>
                  <td className="border px-4 py-2">Neighborhood Distance</td>
                  <td className="border px-4 py-2">55</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2"></td>
                  <td className="border px-4 py-2">0-10 KM</td>
                  <td className="border px-4 py-2">55</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2"></td>
                  <td className="border px-4 py-2">Above 10 - 15 KM</td>
                  <td className="border px-4 py-2">45</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2"></td>
                  <td className="border px-4 py-2">Above 15 - 20 KM</td>
                  <td className="border px-4 py-2">35</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2"></td>
                  <td className="border px-4 py-2">Above 20 KM</td>
                  <td className="border px-4 py-2">No points</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2">2.</td>
                  <td className="border px-4 py-2">Sibling Studying</td>
                  <td className="border px-4 py-2">20</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2">3.</td>
                  <td className="border px-4 py-2">Alumni Parents</td>
                  <td className="border px-4 py-2">20</td>
                </tr>
                <tr>
                  <td className="border px-4 py-2">4.</td>
                  <td className="border px-4 py-2">Single Girl Child</td>
                  <td className="border px-4 py-2">5</td>
                </tr>
                <tr className='bg-[var(--color-text-optional)] text-[var(--color-text-secondary)]'>
                  <td className="border px-4 py-2"></td>
                  <td className="border px-4 py-2">Total</td>
                  <td className="border px-4 py-2">100</td>
                </tr>
              </tbody>
            </table>
          </div>

          {/* Documents Required */}
          <h2 className="text-lg font-bold text-[var(--color-text-secondary)] mt-6">
            4. Documents to be attached at the time of submission of form:
          </h2>
          <ul className="list-disc text-[var(--color-text-secondary)] text-left max-w-2xl ml-4 mt-2">
            <li className="mb-1">Birth Certificate of the Child</li>
            <li className="mb-1">Residence Proof</li>
            <li className="mb-1">Aadhar Card of Child & Parents</li>
            <li className="mb-1">Photographs of Child & Parents</li>
            <li className="mb-1">Caste Certificate (if applicable)</li>
          </ul>

          {/* Admission Schedule */}
          <h2 className="text-lg font-bold text-gray-700 mt-6">
            SCHEDULE FOR ADMISSION FOR THE SESSION 2025-26
          </h2>
          <div className="overflow-x-auto mt-2">
            <table className="w-full border text-[var(--color-text-secondary)] border-[var(--color-text-secondary)]">
              <thead>
                <tr className="bg-[var(--color-text-optional)]">
                  <th className="border px-4 py-2">S.No.</th>
                  <th className="border px-4 py-2">Event</th>
                  <th className="border px-4 py-2">Date</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="border px-4 py-2">1.</td>
                  <td className="border px-4 py-2">Admission Form Availability</td>
                  <td className="border px-4 py-2">1st Dec 2024</td>
                </tr>
                <tr>
                <td className="border px-4 py-2">2.</td>
                  <td className="border px-4 py-2">Last Date of Submission</td>
                  <td className="border px-4 py-2">15th Dec 2024</td>
                </tr>
                <tr>
                <td className="border px-4 py-2">3.</td>
                  <td className="border px-4 py-2">First List Announcement</td>
                  <td className="border px-4 py-2">20th Dec 2024</td>
                </tr>
                <tr>
                <td className="border px-4 py-2">4.</td>
                  <td className="border px-4 py-2">Second List (if required)</td>
                  <td className="border px-4 py-2">27th Dec 2024</td>
                </tr>
              </tbody>
            </table>
            <p className='text-[var(--color-text-secondary)] mt-6'>Admission Forms will be available from 9:00 a.m to 02:00 p.m.</p>
            <p className='text-[var(--color-text-secondary)] mt-1'>Admission Forms received after 4:00 pm on 20 December 2024 (Friday) will not be accepted.</p>
            <p className='text-[var(--color-text-secondary)] mt-1'>Criteria for EWS/DG category admissions shall be as per RTE Act and Directives of Directorate of Education.</p>
          </div>

          {/* Eligibility Criteria */}
          <h2 className="text-lg font-bold text-[var(--color-text-secondary)] mt-6">
            Eligibility Criteria
          </h2>
          <p className="text-[var(--color-text-secondary)] mt-2">
            Minimum Age: 3+ years as on 31st March 2025 for Pre-School Class.
          </p>

          {/* Register Now Button */}
          <div className="mt-6 flex justify-center"
          
          >
            <Button style={{backgroundColor: "var(--color-primary)", transition: "background-color 0.3s ease"
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = "var(--color-text-secondary)"}
            onMouseLeave={(e) => e.target.style.backgroundColor = "var(--color-primary)"}
            >
                Register Now
            </Button>
          </div>
        </div>
      </div>

      {/* Statistics Section */}
      <Statistics />
      <Footer />
    </div>
  );
};

export default AdmissionCriteria;