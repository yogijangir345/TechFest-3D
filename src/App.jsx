import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Float, Html } from "@react-three/drei";
import { useRef, useEffect, useState } from "react";

/* ---------------- 3D HERO ---------------- */

function HologramCore() {
  const ref = useRef();

  useFrame(() => {
    ref.current.rotation.y += 0.003;
    ref.current.rotation.x += 0.002;
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={ref}>
        <icosahedronGeometry args={[1.5, 3]} />
        <meshStandardMaterial
          color="#00ffff"
          emissive="#00ffff"
          emissiveIntensity={2}
          metalness={1}
          roughness={0.1}
          wireframe
        />
      </mesh>
    </Float>
  );
}

function NeonFloor() {
  return (
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -2, 0]}>
      <planeGeometry args={[100, 100, 50, 50]} />
      <meshStandardMaterial
        color="#0a0a0a"
        wireframe
        emissive="#00ffff"
        emissiveIntensity={0.3}
      />
    </mesh>
  );
}

function Particles() {
  const group = useRef();

  useFrame(() => {
    group.current.rotation.y += 0.001;
  });

  const dots = Array.from({ length: 200 });

  return (
    <group ref={group}>
      {dots.map((_, i) => (
        <mesh
          key={i}
          position={[
            (Math.random() - 0.5) * 20,
            (Math.random() - 0.5) * 10,
            (Math.random() - 0.5) * 20
          ]}
        >
          <sphereGeometry args={[0.02, 8, 8]} />
          <meshStandardMaterial color="#ffffff" />
        </mesh>
      ))}
    </group>
  );
}

/* ---------------- APP ---------------- */

export default function App() {

  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 300);
  }, []);

  return (
    <>
      {/* HERO */}
      <div style={{ width: "100vw", Height: "100vh", background: "black", position: "relative" }}>
        <Canvas camera={{ position: [0, 2, 6] }}>
          <ambientLight intensity={0.4} />
          <pointLight position={[5, 5, 5]} intensity={2} color="#00ffff" />
          <pointLight position={[-5, 2, -5]} intensity={1} color="#ff00ff" />

          <HologramCore />
          <NeonFloor />
          <Particles />

          <OrbitControls enableZoom={false} autoRotate autoRotateSpeed={0.8} />
        </Canvas>

        <div style={{
          position: "absolute",
          top: "40%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
          color: "white",
          fontFamily: "Arial"
        }}>
          <h1 style={{
            fontSize: "70px",
            letterSpacing: "6px",
            color: "#00ffff",
            textShadow: "0 0 20px #00ffff"
          }}>
            TECHFEST 3D
          </h1>

          <p style={{ opacity: 0.7 }}>
            Enter The Future Experience
          </p>
        </div>
      </div>

      {/* ABOUT */}
      <div style={{ padding: "60px 20px", background: "black", color: "white", textAlign: "center" }}>
        <h2 style={{ color: "#00ffff", fontSize: "32px" }}>ABOUT TECHFEST</h2>
        <p style={{ maxWidth: "800px", margin: "15px auto", opacity: 0.7 }}>
          TechFest 3D is a futuristic innovation platform where students explore
          Artificial Intelligence, Robotics, Hackathons, and immersive technology experiences.
        </p>
      </div>

      {/* EVENT HIGHLIGHTS */}
      <div style={{ padding: "60px 20px", background: "black", textAlign: "center" }}>
        <h2 style={{ color: "#00ffff", fontSize: "32px" }}>EVENT HIGHLIGHTS</h2>

        <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap", marginTop: "30px" }}>
          {[
            "AI Challenge",
            "24H Hackathon",
            "Robotics Arena"
          ].map((item, i) => (
            <div key={i} style={{
              width: "280px",
              padding: "20px",
              border: "1px solid #00ffff",
              borderRadius: "10px",
              color: "white",
              background: "rgba(0,255,255,0.05)"
            }}>
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* COUNTDOWN */}
      <div style={{
        padding: "70px 20px",
        background: "black",
        textAlign: "center"
      }}>
        <h2 style={{ color: "#00ffff", fontSize: "32px" }}>
          TECHFEST STARTS IN
        </h2>

        <div style={{
          marginTop: "20px",
          fontSize: "42px",
          color: "#00ffff",
          letterSpacing: "4px"
        }}>
          12 : 08 : 45 : 30
        </div>

        <p style={{ opacity: 0.6, marginTop: "10px" }}>
          Days : Hours : Minutes : Seconds
        </p>
      </div>

      {/* SPEAKERS */}
      <div style={{ padding: "60px 20px", background: "black", textAlign: "center" }}>
        <h2 style={{ color: "#00ffff", fontSize: "32px" }}>SPEAKERS</h2>

        <div style={{ display: "flex", justifyContent: "center", gap: "20px", flexWrap: "wrap", marginTop: "30px" }}>
          {[
            {
              name: "AI Expert",
              desc: "IIT Delhi Researcher"
            },
            {
              name: "Robotics Scientist",
              desc: "DRDO Engineer"
            },
            {
              name: "Startup Founder",
              desc: "Tech Innovation Leader"
            }
          ].map((sp, i) => (
            <div key={i} style={{
              width: "240px",
              padding: "25px",
              border: "1px solid #00ffff",
              borderRadius: "12px",
              background: "rgba(0,255,255,0.05)"
            }}>
              <h3 style={{ color: "#00ffff" }}>{sp.name}</h3>
              <p style={{ opacity: 0.7 }}>{sp.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div style={{ padding: "70px 20px", background: "black", textAlign: "center" }}>
        <button style={{
          padding: "15px 40px",
          border: "1px solid #00ffff",
          background: "transparent",
          color: "#00ffff",
          borderRadius: "10px",
          boxShadow: "0 0 20px #00ffff",
          cursor: "pointer"
        }}>
          Register For TechFest
        </button>
      </div>

            {/* TECHFEST JOURNEY */}
      <div style={{ padding: "70px 20px", background: "black", textAlign: "center" }}>
        <h2 style={{ color: "#00ffff", fontSize: "32px" }}>TECHFEST JOURNEY</h2>

        <div style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "20px",
          marginTop: "40px"
        }}>
          {[
            "Idea Submission",
            "Team Formation",
            "Mentorship",
            "Hackathon",
            "Project Showcase",
            "Prize Distribution"
          ].map((step, i) => (
            <div key={i} style={{
              width: "180px",
              padding: "20px",
              border: "1px solid #00ffff",
              borderRadius: "10px",
              color: "white",
              background: "rgba(0,255,255,0.05)"
            }}>
              {step}
            </div>
          ))}
        </div>
      </div>

      {/* TECHNOLOGY DOMAINS */}
      <div style={{ padding: "70px 20px", background: "#030303", textAlign: "center" }}>
        <h2 style={{ color: "#00ffff", fontSize: "32px" }}>TECHNOLOGY DOMAINS</h2>

        <div style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "20px",
          marginTop: "40px"
        }}>
          {[
            "Artificial Intelligence",
            "Robotics",
            "Cyber Security",
            "Cloud Computing",
            "Web Development",
            "Data Science"
          ].map((item, i) => (
            <div key={i} style={{
              width: "220px",
              padding: "25px",
              border: "1px solid #00ffff",
              borderRadius: "12px",
              color: "white",
              background: "rgba(0,255,255,0.05)"
            }}>
              {item}
            </div>
          ))}
        </div>
      </div>

      {/* WORKSHOPS */}
      <div style={{ padding: "70px 20px", background: "black", textAlign: "center" }}>
        <h2 style={{ color: "#00ffff", fontSize: "32px" }}>WORKSHOPS</h2>

        <div style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "25px",
          marginTop: "40px"
        }}>
          {[
            {
              title: "AI & Machine Learning",
              info: "Beginner • 3 Hours"
            },
            {
              title: "Drone Technology",
              info: "Intermediate • 2 Hours"
            },
            {
              title: "Cyber Security",
              info: "Beginner • 2.5 Hours"
            },
            {
              title: "Cloud Computing",
              info: "Advanced • 3 Hours"
            }
          ].map((item, i) => (
            <div key={i} style={{
              width: "250px",
              padding: "25px",
              border: "1px solid #00ffff",
              borderRadius: "12px",
              color: "white",
              background: "rgba(0,255,255,0.05)"
            }}>
              <h3 style={{ color: "#00ffff" }}>{item.title}</h3>
              <p style={{ opacity: 0.7 }}>{item.info}</p>
            </div>
          ))}
        </div>
      </div>

      {/* COMPETITIONS */}
      <div style={{ padding: "70px 20px", background: "#030303", textAlign: "center" }}>
        <h2 style={{ color: "#00ffff", fontSize: "32px" }}>COMPETITIONS</h2>

        <div style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "25px",
          marginTop: "40px"
        }}>
          {[
            ["AI Challenge", "Prize Pool ₹50,000"],
            ["24 Hour Hackathon", "Prize Pool ₹30,000"],
            ["Robotics Arena", "Prize Pool ₹25,000"],
            ["Startup Pitch", "Prize Pool ₹20,000"]
          ].map((item, i) => (
            <div key={i} style={{
              width: "260px",
              padding: "25px",
              border: "1px solid #00ffff",
              borderRadius: "12px",
              color: "white",
              background: "rgba(0,255,255,0.05)"
            }}>
              <h3 style={{ color: "#00ffff" }}>{item[0]}</h3>
              <p style={{ opacity: 0.7 }}>{item[1]}</p>
            </div>
          ))}
        </div>
      </div>

      {/* INNOVATION STATS */}
      <div style={{ padding: "80px 20px", background: "black", textAlign: "center" }}>
        <h2 style={{ color: "#00ffff", fontSize: "32px" }}>INNOVATION STATS</h2>

        <div style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "40px",
          marginTop: "40px"
        }}>
          {[
            ["5000+", "Participants"],
            ["150+", "Projects"],
            ["50+", "Mentors"],
            ["20+", "Workshops"]
          ].map((item, i) => (
            <div key={i}>
              <h1 style={{
                color: "#00ffff",
                textShadow: "0 0 15px #00ffff",
                fontSize: "70px"
              }}>
                {item[0]}
              </h1>

              <p style={{ color: "white", opacity: 0.7 }}>
                {item[1]}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* SPONSORS */}
      <div style={{ padding: "70px 20px", background: "#030303", textAlign: "center" }}>
        <h2 style={{ color: "#00ffff", fontSize: "32px" }}>OUR SPONSORS</h2>

        <div style={{
          display: "flex",
          justifyContent: "center",
          flexWrap: "wrap",
          gap: "20px",
          marginTop: "40px"
        }}>
          {["Google", "Microsoft", "Intel", "NVIDIA"].map((s, i) => (
            <div key={i} style={{
              width: "200px",
              padding: "25px",
              border: "1px solid #00ffff",
              borderRadius: "10px",
              color: "white"
            }}>
              {s}
            </div>
          ))}
        </div>
      </div>

  {/* FAQ */}
<div
  style={{
    padding: "90px 20px",
    background: "black",
    textAlign: "center"
  }}
>
  <h2
    style={{
      color: "#00ffff",
      fontSize: "42px",
      marginBottom: "50px",
      textShadow: "0 0 15px #00ffff"
    }}
  >
    FAQ
  </h2>

  <div
    style={{
      maxWidth: "700px",
      margin: "0 auto",
      display: "flex",
      flexDirection: "column",
      gap: "20px"
    }}
  >
    {[
      {
        q: "Who can participate?",
        a: "Students from all colleges can participate."
      },
      {
        q: "Is there a registration fee?",
        a: "No, participation is completely free."
      },
      {
        q: "Can first year students join?",
        a: "Yes, students of all years are welcome."
      },
      {
        q: "Do I need a team?",
        a: "You can participate individually or in teams depending on the event."
      }
    ].map((item, i) => (
      <div
        key={i}
        style={{
          padding: "25px",
          border: "1px solid #00ffff",
          borderRadius: "12px",
          background: "rgba(0,255,255,0.05)",
          textAlign: "left",
          boxShadow: "0 0 15px rgba(0,255,255,0.15)"
        }}
      >
        <h3
          style={{
            color: "#00ffff",
            marginBottom: "10px",
            fontSize: "24px"
          }}
        >
          {item.q}
        </h3>

        <p
          style={{
            color: "white",
            opacity: 0.85,
            lineHeight: "1.6"
          }}
        >
          {item.a}
        </p>
      </div>
    ))}
  </div>
</div>

      {/* CONTACT */}
      <div style={{
        padding: "80px 20px",
        background: "#030303",
        textAlign: "center",
        color: "white"
      }}>
        <h2 style={{ color: "#00ffff", fontSize: "32px" }}>CONTACT US</h2>

        <div style={{ marginTop: "30px", opacity: 0.8 }}>
          <p>📧 techfest@college.edu</p>
          <p>📞 +91 98765 43210</p>
          <p>📍 IIT Campus, New Delhi</p>
          <p>🌐 www.techfest3d.com</p>
        </div>
      </div>

      {/* FOOTER */}
      <div style={{
        padding: "40px 20px",
        background: "#050505",
        textAlign: "center",
        color: "white",
        opacity: 0.7
      }}>
        <p>© 2026 TechFest 3D | Built for Innovation & Future Engineers</p>
      </div>

    </>
  );
}