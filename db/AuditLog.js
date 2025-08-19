import mongoose from "mongoose";

const auditLogSchema = new mongoose.Schema({
  ticketId: { type: mongoose.Schema.Types.ObjectId, ref: "Ticket", required: true },
  traceId: { type: String, required: true },  // UUID for tracking across steps
  actor: { type: String, enum: ["system", "agent", "user"], required: true },
  action: { type: String, required: true },   // e.g. TICKET_CREATED, AGENT_CLASSIFIED
  meta: { type: Object },                     // JSON blob with extra info
  timestamp: { type: Date, default: Date.now }
});

export default mongoose.model("AuditLog", auditLogSchema);
