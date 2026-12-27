import "./Activity.css";

const highlights=[
 {value:"1,200+",label:"DSA problems solved",detail:"Consistent algorithm practice"},
 {value:"40+",label:"Coding contests",detail:"Competitive programming experience"},
 {value:"60 Days",label:"GeekStreak60 completed",detail:"A completed daily problem-solving challenge"},
];
const repositories=[
 {name:"AI + IoT Industrial Safety",description:"Computer vision, ESP32 sensors and a monitoring dashboard.",url:"https://github.com/Girjendra/AI_and_IoT_based_Hazardous_Activity_Detection_System",tag:"AI · IoT"},
 {name:"Diabetes Predictor",description:"A machine-learning application for diabetes risk prediction.",url:"https://github.com/Girjendra/diabetes-predictor-app",tag:"Machine Learning"},
 {name:"Web Chess",description:"A browser-based chess application.",url:"https://github.com/Girjendra/web-chess-app",tag:"Web Development"},
];
export default function Activity(){return <section id="activity" className="activity-section"><div className="activity-wrap"><header><span>BUILDING IN PUBLIC</span><h2>Learning, solving <em>and shipping.</em></h2><p>A snapshot of my problem-solving practice and selected public work. Visit GitHub for the live contribution history and complete repository list.</p></header><div className="activity-stats">{highlights.map(x=><article key={x.label}><strong>{x.value}</strong><span>{x.label}</span><small>{x.detail}</small></article>)}</div><div className="activity-repo-heading"><h3>Selected repositories</h3><a href="https://github.com/Girjendra" target="_blank" rel="noreferrer">Explore GitHub ↗</a></div><div className="activity-repos">{repositories.map(r=><a className="activity-repo" href={r.url} target="_blank" rel="noreferrer" key={r.name}><span>{r.tag}</span><h4>{r.name}</h4><p>{r.description}</p><b>View repository ↗</b></a>)}</div></div></section>}