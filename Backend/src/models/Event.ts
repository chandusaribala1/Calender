import mongoose from "mongoose";

const EventSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    start: { type: Date, required: true },
    end: { type: Date, required: true },
    description: String,
    color: String,
    allDay: Boolean
  },
  { timestamps: true }
);

export default mongoose.model("Event", EventSchema);
