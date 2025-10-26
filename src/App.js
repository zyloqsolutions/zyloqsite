/*
Single-file React component for Zyloq Integrated Solutions
- Tailwind CSS classes are used (assumes Tailwind is installed)
- This is a single-page, responsive website layout with sections:
  Hero, About, Services, Projects, AMC, Sister Company, Contact, Footer
- Replace placeholders (logo, images, contact info) with your real assets.
- Export: copy this file into a React project (create-react-app, Vite, Next.js) and ensure Tailwind is configured.
*/

import React from 'react';

export default function ZyloqSite() {
  return (
    <div className="min-h-screen font-sans text-gray-800 bg-gray-50">
      {/* Navbar */}
      <header className="bg-white shadow-sm sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-md bg-gradient-to-br from-slate-700 to-slate-500 flex items-center justify-center text-white font-bold">Z</div>
            <div>
              <div className="font-semibold">Zyloq Integrated Solutions</div>
              <div className="text-xs text-gray-500">MEP • Civil • Carpentry • Maintenance</div>
            </div>
          </div>

          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#home" className="hover:text-slate-700">Home</a>
            <a href="#services" className="hover:text-slate-700">Services</a>
            <a href="#projects" className="hover:text-slate-700">Projects</a>
            <a href="#amc" className="hover:text-slate-700">AMC</a>
            <a href="#contact" className="hover:text-slate-700">Contact</a>
          </nav>

          <div className="flex items-center gap-3">
            <a href="mailto:info@zyloqsolution.com" className="hidden md:inline-block px-4 py-2 text-sm bg-slate-800 text-white rounded-md">Get a Quote</a>
            <button className="md:hidden p-2 rounded-md border">Menu</button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section id="home" className="bg-[url('https://images.unsplash.com/photo-1504711434969-e33886168f5c?auto=format&fit=crop&w=1400&q=60')] bg-cover bg-center">
        <div className="backdrop-brightness-90">
          <div className="max-w-6xl mx-auto px-6 py-28 text-white">
            <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">Reliable Technical & Building Maintenance Across the UAE</h1>
            <p className="mt-4 text-lg max-w-2xl">MEP, Civil, Carpentry, Painting, and Annual Maintenance Contracts — tailored for villas, apartments and commercial properties.</p>
            <div className="mt-8 flex gap-3">
              <a href="#contact" className="bg-white text-slate-800 px-5 py-3 rounded-md font-medium shadow">Request a Free Quote</a>
              <a href="#services" className="border border-white px-5 py-3 rounded-md">Our Services</a>
            </div>

            <div className="mt-8 flex gap-6 text-sm">
              <div>
                <div className="text-2xl font-bold">10+</div>
                <div className="text-xs">Years Experience</div>
              </div>
              <div>
                <div className="text-2xl font-bold">500+</div>
                <div className="text-xs">Projects Completed</div>
              </div>
              <div>
                <div className="text-2xl font-bold">24/7</div>
                <div className="text-xs">Emergency Support</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-6xl mx-auto px-6 -mt-12">
        {/* About */}
        <section className="bg-white rounded-2xl shadow p-8">
          <div className="md:flex md:gap-10">
            <div className="md:flex-1">
              <h2 className="text-2xl font-semibold">About Zyloq Integrated Solutions</h2>
              <p className="mt-3 text-gray-600">Zyloq Integrated Solutions is a UAE-based technical services company providing expert MEP, civil, carpentry, joinery, painting and building maintenance. Our team of certified engineers and skilled technicians deliver safe, cost-effective, and timely solutions for residential and commercial clients.</p>

              <ul className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3 text-sm text-gray-600">
                <li>✅ Quality workmanship</li>
                <li>✅ Safety-compliant operations</li>
                <li>✅ Transparent quotations</li>
              </ul>
            </div>

            <div className="md:w-96 mt-6 md:mt-0">
              <div className="rounded-lg overflow-hidden shadow">
                <img src="https://images.unsplash.com/photo-1581093588401-6c9c7b8b3a39?auto=format&fit=crop&w=1200&q=60" alt="team" className="w-full h-56 object-cover" />
              </div>
            </div>
          </div>
        </section>

        {/* Services */}
        <section id="services" className="mt-8">
          <h3 className="text-xl font-semibold mb-4">Our Services</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ServiceCard title="MEP Works" description="Electrical, plumbing, HVAC installation & troubleshooting by certified technicians."/>
            <ServiceCard title="Civil & Carpentry" description="Renovations, structural repairs, bespoke woodwork and joinery solutions."/>
            <ServiceCard title="Painting & Finishing" description="Interior/exterior painting, decorative finishes and protective coatings."/>
            <ServiceCard title="Building Maintenance" description="Scheduled maintenance, emergency repairs and preventive care for villas & buildings."/>
            <ServiceCard title="AMC Contracts" description="Custom Annual Maintenance Contracts with planned visits, priority support and discounted parts."/>
            <ServiceCard title="AC Repair (Sister Co.)" description="In partnership with Ras Al Mamzar AC Repairing & Maintenance for AC installations & servicing."/>
          </div>
        </section>

        {/* Projects */}
        <section id="projects" className="mt-10 bg-white rounded-2xl shadow p-6">
          <h3 className="text-xl font-semibold mb-4">Selected Projects</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <ProjectCard title="Villa AMC - Sharjah" img="https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=1200&q=60" />
            <ProjectCard title="HVAC Upgrade - Dubai" img="https://images.unsplash.com/photo-1582719478126-58e4b0bcd3b9?auto=format&fit=crop&w=1200&q=60" />
            <ProjectCard title="Full Refurb - Ajman" img="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=60" />
          </div>
        </section>

        {/* AMC Section */}
        <section id="amc" className="mt-8 p-6 rounded-2xl">
          <div className="md:flex md:gap-8 items-center">
            <div className="md:flex-1 bg-gradient-to-r from-slate-800 to-slate-600 text-white rounded-xl p-6 shadow">
              <h4 className="text-2xl font-semibold">Annual Maintenance Contracts (AMC)</h4>
              <p className="mt-3">Our AMCs are tailored for villas and small buildings — covering preventive maintenance, scheduled inspections, discounted spare parts pricing and priority emergency response.</p>
              <ul className="mt-4 text-sm">
                <li>• Planned visits (quarterly / bi-monthly / monthly)</li>
                <li>• 24/7 emergency support</li>
                <li>• Transparent pricing and scope</li>
              </ul>
              <div className="mt-4">
                <a href="mailto:info@zyloqsolution.com?subject=AMC%20Enquiry" className="inline-block px-4 py-2 bg-white text-slate-800 rounded-md font-medium">Enquire about AMC</a>
              </div>
            </div>

            <div className="md:w-96 mt-6 md:mt-0">
              <div className="bg-white rounded-xl p-4 shadow">
                <h5 className="font-semibold">Quick AMC Quote</h5>
                <form className="mt-3 grid gap-3">
                  <input placeholder="Name" className="border rounded px-3 py-2 text-sm" />
                  <input placeholder="Phone" className="border rounded px-3 py-2 text-sm" />
                  <select className="border rounded px-3 py-2 text-sm">
                    <option>Villa - Single Floor</option>
                    <option>Villa - Multi Floor</option>
                    <option>Apartment</option>
                  </select>
                  <button type="button" className="bg-slate-800 text-white px-3 py-2 rounded">Request Quote</button>
                </form>
                <p className="text-xs text-gray-500 mt-2">We will contact you within 24 hours.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Sister Company */}
        <section className="mt-8 bg-white rounded-2xl shadow p-6">
          <h4 className="font-semibold">Sister Company</h4>
          <div className="mt-3 md:flex md:items-center md:gap-6">
            <img src="https://images.unsplash.com/photo-1582719478126-58e4b0bcd3b9?auto=format&fit=crop&w=800&q=60" alt="ras al mamzar" className="w-44 h-28 object-cover rounded-md shadow" />
            <div>
              <div className="font-semibold">Ras Al Mamzar AC Repairing & Maintenance</div>
              <p className="text-sm text-gray-600 mt-1">Trusted partner for all AC installation, servicing and emergency repairs. Works closely with Zyloq to deliver complete building comfort solutions.</p>
              <a href="#contact" className="text-sm inline-block mt-2 text-slate-700">Contact Us for AC Services →</a>
            </div>
          </div>
        </section>

        {/* Contact */}
        <section id="contact" className="mt-8 bg-white rounded-2xl shadow p-6 mb-12">
          <h4 className="font-semibold">Contact & Location</h4>
          <div className="mt-4 md:flex md:gap-8">
            <div className="md:flex-1">
              <p className="text-gray-600">For enquiries, quotes, and emergency support:</p>
              <ul className="mt-3 text-sm text-gray-700">
                <li>📍 Office: Dubai, UAE (add your full address)</li>
                <li>📞 Phone: +971 4 XXX XXXX</li>
                <li>✉️ Email: info@zyloqsolution.com</li>
              </ul>

              <div className="mt-4">
                <a className="inline-block px-4 py-2 bg-slate-800 text-white rounded-md" href="https://wa.me/971XXXXXXXX">WhatsApp Us</a>
                <a className="ml-3 inline-block px-4 py-2 border rounded-md" href="mailto:info@zyloqsolution.com">Email</a>
              </div>
            </div>

            <div className="md:w-96 mt-6 md:mt-0">
              <div className="w-full h-56 rounded overflow-hidden border">
                {/* Placeholder for Google Map iframe */}
                <iframe title="map" className="w-full h-full" src="https://maps.google.com/maps?q=Dubai&t=&z=13&ie=UTF8&iwloc=&output=embed"></iframe>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-8">
        <div className="max-w-6xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between text-sm text-gray-600">
          <div>© {new Date().getFullYear()} Zyloq Integrated Solutions. All rights reserved.</div>
          <div className="mt-3 md:mt-0">Designed for clarity • SEO-ready structure</div>
        </div>
      </footer>
    </div>
  );
}


function ServiceCard({ title, description }){
  return (
    <div className="bg-white rounded-xl p-4 shadow-sm border">
      <h5 className="font-semibold">{title}</h5>
      <p className="text-sm text-gray-600 mt-2">{description}</p>
    </div>
  );
}

function ProjectCard({ title, img }){
  return (
    <div className="rounded-lg overflow-hidden border">
      <img src={img} alt={title} className="w-full h-40 object-cover" />
      <div className="p-3">
        <div className="font-medium">{title}</div>
        <div className="text-xs text-gray-500">Short project note or client testimonial.</div>
      </div>
    </div>
  );
}
