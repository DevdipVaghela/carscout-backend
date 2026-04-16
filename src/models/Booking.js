const bookingSchema = new mongoose.Schema({
  buyer: String,
  car: String,
  date: Date,
});

export default mongoose.model("Booking", bookingSchema);