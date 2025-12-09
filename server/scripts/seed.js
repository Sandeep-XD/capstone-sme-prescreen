import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import User from '../src/models/user.model.js';
import RequirementSet from '../src/models/requirement.model.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/sme-prescreen';

const run = async () => {
  await mongoose.connect(MONGO_URI);
  console.log('Connected to Mongo for seed');

  await Promise.all([User.deleteMany({}), RequirementSet.deleteMany({})]);

  const admin = await User.create({
    email: 'admin@bank.test',
    password: await bcrypt.hash('Admin123!', 10),
    role: 'admin',
    name: 'Admin',
  });
  const applicant = await User.create({
    email: 'applicant@bank.test',
    password: await bcrypt.hash('Applicant123!', 10),
    role: 'applicant',
    name: 'Applicant',
  });

  await RequirementSet.create({
    loanType: 'working_capital',
    businessTypes: ['trading', 'services', 'manufacturing'],
    version: 1,
    requirements: [
      { key: 'pan', label: 'PAN', mandatory: true, fileTypes: ['pdf', 'jpg', 'jpeg', 'png'], maxSizeBytes: 5 * 1024 * 1024, minPages: 1, examples: ['pan.pdf'] },
      { key: 'bank_statement', label: 'Latest Bank Statement (6 months)', mandatory: true, fileTypes: ['pdf'], maxSizeBytes: 10 * 1024 * 1024, minPages: 1, examples: ['statement.pdf'] },
      { key: 'gst', label: 'GST Certificate', mandatory: false, fileTypes: ['pdf'], maxSizeBytes: 5 * 1024 * 1024, minPages: 1 },
    ],
  });

  console.log('Seeded users:', admin.email, applicant.email);
  await mongoose.disconnect();
  console.log('Done.');
};

run().catch((err) => {
  console.error(err);
  process.exit(1);
});

