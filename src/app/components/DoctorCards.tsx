// src/app/components/DoctorCards.tsx
import Image from 'next/image'

const doctors = [
  { name: 'Dr. Sarah Ali', specialty: 'Dermatologist', img: '/doctor.jpg' },
  { name: 'Dr. Hassan Raza', specialty: 'Cardiologist', img: '/hassan.jpg' },
  { name: 'Dr. Ayesha Khan', specialty: 'General Physician', img: '/health.webp' },
]

const DoctorCards = () => {
  return (
    <section className="py-12">
      <h2 className="text-3xl font-bold text-center mb-8">Top Rated Doctors</h2>
      <div className="grid md:grid-cols-3 gap-6">
        {doctors.map((doc, i) => (
          <div key={i} className="bg-white rounded-lg shadow-md p-4 text-center">
            <Image src={doc.img} alt={doc.name} width={200} height={200} className="mx-auto rounded-full mb-4" />
            <h3 className="text-xl font-semibold">{doc.name}</h3>
            <p className="text-gray-600">{doc.specialty}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default DoctorCards
