export default function AlertList() {
  const alerts = [
    "Segregation dropped below 90%",
    "Camera feed offline",
    "Hazardous waste detected"
  ];

  return (
    <ul>
      {alerts.map((a, i) => (
        <li key={i}>{a}</li>
      ))}
    </ul>
  );
}
