import img1 from "../assets/Images/IPL-3.jpeg";
import demo from "../assets/videos/VID20250611141557.mp4";
import Student from "../assets/external/student.json";
import Family from "../assets/external/Student2.json";
export const MediaFiles = () => {
  console.log(Family);
  return (
    <div>
      <h4>this is media files man...</h4>
      <img src={img1} alt="image" height={200} width={300} />
      <video controls>
        <source src={demo} width={50} height={100} />
      </video>
      <img src="vite.svg" alt="hi" />
      <ul>
        <li>{Student.age}</li>
        <li>{Student.name}</li>
      </ul>
      {Family.map((item, index) => (
        <div key={index} style={{ border: "1px solid green", width: "5rem" }}>
          <p>{item.name}</p>
          <p>{item.age}</p>
        </div>
      ))}
    </div>
  );    
};
