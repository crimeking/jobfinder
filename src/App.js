import React, { useState, useEffect } from "react";

export default function JobFinderApp() {
  const [location, setLocation] = useState(null);
  const [selectedDistrict, setSelectedDistrict] = useState("Belize");
  const [loading, setLoading] = useState(true);

  const jobs = [
    {
      id: 1,
      title: "Customer Service Agent - RCC BPO",
      district: "Belize",
      site: "https://rccbpo.com/apply",
    },
    {
      id: 2,
      title: "Design Depot Careers",
      district: "Belize",
      site: "https://designdepot.bz/career-center/",
    },
    {
      id: 3,
      title: "TransparentBPO",
      district: "Belize",
      site: "https://ramp.transparentbpo.com/careers/locations/belize",
    },
    {
      id: 4,
      title: "Protel BPO",
      district: "Belize",
      site: "https://protelbpo.breezy.hr/",
    },
    {
      id: 5,
      title: "Bennys Careers",
      district: "Belize",
      site: "https://www.bennys.bz/careers/",
    },
    {
      id: 6,
      title: "Local Cafe Hiring",
      district: "Belize",
      address: "123 Main St, Belize City",
      phone: "+501-123-4567",
    },
    {
      id: 7,
      title: "Customer Service Agent - RCC BPO",
      district: "Cayo",
      site: "https://rccbpo.com/apply",
    },
    {
      id: 8,
      title: "Design Depot Careers",
      district: "Cayo",
      site: "https://designdepot.bz/career-center/",
    },
    {
      id: 9,
      title: "TransparentBPO",
      district: "Cayo",
      site: "https://ramp.transparentbpo.com/careers/locations/belize",
    },
    {
      id: 10,
      title: "Protel BPO",
      district: "Cayo",
      site: "https://protelbpo.breezy.hr/",
    },
    {
      id: 11,
      title: "Bennys Careers",
      district: "Cayo",
      site: "https://www.bennys.bz/careers/",
    },
    {
      id: 12,
      title: "Local Shop Hiring",
      district: "Cayo",
      address: "45 Market Rd, San Ignacio",
      phone: "+501-234-5678",
    },
  ];

  const districts = [
    "Belize",
    "Cayo",
    "Corozal",
    "Orange Walk",
    "Stann Creek",
    "Toledo",
  ];

  const detectDistrict = (lat, lon) => {
    if (lat > 18.0 && lon < -88.2) return "Corozal";
    if (lat > 17.8 && lat < 18.0 && lon < -88.3) return "Orange Walk";
    if (lat > 17.0 && lat < 17.8 && lon < -88.2) return "Belize";
    if (lat > 16.8 && lat < 17.4 && lon < -89.0) return "Cayo";
    if (lat > 16.5 && lat < 17.0 && lon > -88.5) return "Stann Creek";
    if (lat < 16.5) return "Toledo";
    return "Belize";
  };

  useEffect(() => {
    if (!navigator.geolocation) {
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const userLat = pos.coords.latitude;
        const userLon = pos.coords.longitude;

        setLocation({ lat: userLat, lon: userLon });
        setSelectedDistrict(detectDistrict(userLat, userLon));
        setLoading(false);
      },
      (error) => {
        console.error("Geolocation error:", error);
        setLoading(false);
      }
    );
  }, []);

  const jobsInDistrict = jobs.filter(
    (job) => job.district.toLowerCase() === selectedDistrict.toLowerCase()
  );

  return (
    <div
      style={{
        padding: "20px",
        fontFamily: "Arial",
        minHeight: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1470&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        color: "#fff",
      }}
    >
      <h1 style={{ textAlign: "center" }}>🔎 UpGen Bz Job Finder</h1>

      {loading ? (
        <p>Fetching your location...</p>
      ) : location ? (
        <p>
          📍 Location detected: {selectedDistrict}
          <br />
          🌐 Latitude: {location.lat.toFixed(5)}
          <br />
          🌐 Longitude: {location.lon.toFixed(5)}
        </p>
      ) : (
        <p>📍 Location not available. Using default district.</p>
      )}

      {/* District buttons */}
      <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
        {districts.map((district) => (
          <button
            key={district}
            onClick={() => setSelectedDistrict(district)}
            style={{
              padding: "10px",
              borderRadius: "8px",
              border: "none",
              cursor: "pointer",
              background:
                selectedDistrict === district ? "#007bff" : "rgba(0,0,0,0.6)",
              color: "white",
            }}
          >
            {district}
          </button>
        ))}
      </div>

      <h2>{selectedDistrict} District Jobs</h2>

      {jobsInDistrict.length > 0 ? (
        <ul style={{ listStyle: "none", padding: 0 }}>
          {jobsInDistrict.map((job) => (
            <li
              key={job.id}
              style={{
                margin: "10px 0",
                padding: "15px",
                border: "1px solid #fff",
                borderRadius: "10px",
                backgroundColor: "rgba(0,0,0,0.5)",
              }}
            >
              <h3>{job.title}</h3>
              <p>District: {job.district}</p>

              {job.site ? (
                <a href={job.site} target="_blank" rel="noopener noreferrer">
                  <button
                    style={{
                      padding: "10px",
                      borderRadius: "5px",
                      background: "#007bff",
                      color: "white",
                      border: "none",
                      cursor: "pointer",
                    }}
                  >
                    Visit Site
                  </button>
                </a>
              ) : (
                <div>
                  <p>📍 Address: {job.address}</p>
                  <p>📞 Phone: {job.phone}</p>
                </div>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p>No jobs available in this district right now.</p>
      )}
    </div>
  );
}
