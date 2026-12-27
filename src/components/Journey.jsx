import "./Journey.css";
const milestones=[
{year:"2024",title:"Started the DSA journey",description:"Began building programming foundations and practising Data Structures and Algorithms using C++."},
{year:"2026",title:"1,200+ problems solved",description:"Built consistency across problem-solving platforms and strengthened algorithmic thinking."},
{year:"2026",title:"40+ coding contests",description:"Put problem-solving skills to the test through regular competitive programming contests."},
{year:"2026",title:"Completed GeekStreak60",description:"Completed the GeeksforGeeks 60-Day POTD Challenge and earned the Expert POTD Solver recognition."},
{year:"2026",title:"Research internship at IIITDM Jabalpur",description:"Completed a six-week research internship exploring cybersecurity, 5G network intrusion detection and GAN-based approaches."},
{year:"2026",title:"Built an AI + IoT industrial-safety prototype",description:"Developed an academic project combining YOLOv8s computer vision, ESP32 sensors, a Flask backend and a React dashboard."}
];
export default function Journey(){return <section id="journey" className="journey-section"><div className="journey-wrap"><header><span>THE ROAD SO FAR</span><h2>Progress is built <em>one step at a time.</em></h2><p>A few milestones that reflect what I've learned, explored and built.</p></header><div className="journey-list">{milestones.map((item,i)=><article className="journey-item" key={item.title}><div className="journey-marker"><span/></div><div className="journey-card"><small>{item.year} · MILESTONE {String(i+1).padStart(2,"0")}</small><h3>{item.title}</h3><p>{item.description}</p></div></article>)}</div></div></section>}