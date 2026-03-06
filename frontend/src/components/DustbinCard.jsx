function DustbinCard({ name, level }) {

  let status = "Empty";
  let color = "green";
  let statusClass = "empty";

  if (level > 80) {
    status = "Full";
    color = "red";
    statusClass = "full";
  } 
  else if (level > 40) {
    status = "Medium";
    color = "orange";
    statusClass = "medium";
  }

  return (
    <div className="card">

      <div className="bin-icon">🗑️</div>

      <h3>{name}</h3>

      <div className="progress-bar">
        <div
          className="progress-fill"
          style={{
            width: `${level}%`,
            backgroundColor: color
          }}
        ></div>
      </div>

      <p>Fill Level: {level}%</p>

      <p className={`status ${statusClass}`}>
        Status: {status}
      </p>

    </div>
  );
}

export default DustbinCard;