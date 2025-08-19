import mongoose from "mongoose";

const agentSuggestionSchema = new mongoose.Schema({
  ticketId: { type: mongoose.Schema.Types.ObjectId, ref: "Ticket", required: true },
  predictedCategory: { type: String, enum: ["billing", "tech", "shipping", "other"], required: true },
  articleIds: [{ type: mongoose.Schema.Types.ObjectId, ref: "Article" }],
  draftReply: { type: String },
  confidence: { type: Number, required: true },
  autoClosed: { type: Boolean, default: false },
  modelInfo: {
    provider: { type: String },
    model: { type: String },
    promptVersion: { type: String },
    latencyMs: { type: Number }
  }
}, { timestamps: true });

export default mongoose.model("AgentSuggestion", agentSuggestionSchema);
