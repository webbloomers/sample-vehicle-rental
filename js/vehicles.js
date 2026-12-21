async function loadVehicles() {
  const response = await fetch("data/vehicles.json");
  if (!response.ok) {
    throw new Error("Could not load vehicles: " + response.status);
  }
  const vehicles = await response.json();
  return vehicles.map((v) => ({
    ...v,
    seats: Number(v.seats),
    price_per_day: Number(v.price_per_day),
  }));
}