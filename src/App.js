function Profile() {
  return (
    <img
      src="https://cvsu.edu.ph/wp-content/uploads/2023/09/CvSU-Front-09-2023-scaled.jpg"
      alt=""
    />
  );
}

function Cvsu() {
  return (
    <img
      src="https://services.cvsu.edu.ph/tracking/assets/img/cvsubg.jpg"
      alt="c"
    />
  );
}




export default function Gallery() {
  return (
    <section>
      <h1>This is my school</h1>
      <Cvsu />

      <h1>Terrence Crawford</h1>
      <img 
        src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSddBjC52Go_79eOoweU4vSNHU88Wr0pf3Kug&s"
        alt =""
      />
    </section>
  );
}
