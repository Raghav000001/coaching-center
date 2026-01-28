import mongoose from 'mongoose';

const noteSchema = new mongoose.Schema({
  text: { type: String, required: true },
  addedAt: { type: Date, default: Date.now },
});

const leadSchema = new mongoose.Schema({
  parentName: { type: String, required: true },
  childName: { type: String, required: true },
  grade: { type: String, enum: ['UKG', 'LKG', 'KG', 'Class 1', 'Class 2', 'Class 3', 'Class 4', 'Class 5', 'Class 6', 'Class 7', 'Class 8'], required: true },
  subjects: [{ type: String }],
  phone: { type: String, required: true, unique: true },
  email: { type: String },
  message: { type: String },
  status: {
    type: String,
    enum: ['new', 'contacted', 'demo', 'enrolled', 'not_interested'],
    default: 'new',
  },
  notes: [noteSchema],
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
});

export const Lead = mongoose.models.Lead || mongoose.model('Lead', leadSchema);
