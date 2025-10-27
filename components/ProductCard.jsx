export default function ProductCard({ phone }) {
  return (
    <div className="card">
      <h3>{phone.name}</h3>
      <p>Brand: {phone.brand}</p>
      <p>Price: ₹{phone.price}</p>
      <p>Camera: {phone.camera}</p>
      <p>Battery: {phone.battery}</p>
      <p>Display: {phone.display}</p>
      <p>Processor: {phone.processor}</p>
    </div>
  );
}
