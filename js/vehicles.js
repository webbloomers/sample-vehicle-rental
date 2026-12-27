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
const PHONE = "91XXXXXXXXXX"; // country code + number, digits only

function whatsappLink(vehicle) {
  const message = `Hi, I want to rent the ${vehicle.name} (₹${vehicle.price_per_day}/day). Is it available?`;
  return `https://wa.me/${PHONE}?text=${encodeURIComponent(message)}`;
}

function callLink() {
  return `tel:+${PHONE}`;
}