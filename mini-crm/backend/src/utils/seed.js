require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../config/db');
const User = require('../models/User');
const Customer = require('../models/Customer');
const Interaction = require('../models/Interaction');

const run = async () => {
  await connectDB();
  console.log('🧹 Clearing old data...');
  await Promise.all([
    User.deleteMany({}),
    Customer.deleteMany({}),
    Interaction.deleteMany({}),
  ]);

  console.log('👤 Creating users...');
  const admin = await User.create({
    fullName: 'Quản trị viên',
    username: 'admin',
    email: 'admin@crm.local',
    password: 'admin123',
    role: 'admin',
  });
  const staff = await User.create({
    fullName: 'Nhân viên A',
    username: 'staff',
    email: 'staff@crm.local',
    password: 'staff123',
    role: 'staff',
  });
  const staff2 = await User.create({
    fullName: 'Nhân viên B',
    username: 'staff2',
    email: 'staff2@crm.local',
    password: 'staff123',
    role: 'staff',
  });

  console.log('👥 Creating customers...');
  const customersData = [
    { fullName: 'Nguyễn Văn An', phone: '0901111111', email: 'an@example.com', gender: 'male', customerType: 'vip', address: 'Hà Nội', dateOfBirth: new Date('1990-01-15') },
    { fullName: 'Trần Thị Bình', phone: '0902222222', email: 'binh@example.com', gender: 'female', customerType: 'regular', address: 'TP.HCM', dateOfBirth: new Date('1992-05-20') },
    { fullName: 'Lê Hoàng Cường', phone: '0903333333', email: 'cuong@example.com', gender: 'male', customerType: 'new', address: 'Đà Nẵng' },
    { fullName: 'Phạm Thu Dung', phone: '0904444444', email: 'dung@example.com', gender: 'female', customerType: 'potential', address: 'Hải Phòng' },
    { fullName: 'Hoàng Minh Đức', phone: '0905555555', email: 'duc@example.com', gender: 'male', customerType: 'vip', address: 'Cần Thơ', status: 'active' },
    { fullName: 'Vũ Thị Em', phone: '0906666666', email: 'em@example.com', gender: 'female', customerType: 'regular', address: 'Huế' },
    { fullName: 'Đỗ Văn Phong', phone: '0907777777', email: 'phong@example.com', gender: 'male', customerType: 'new', address: 'Nha Trang' },
    { fullName: 'Bùi Thị Giang', phone: '0908888888', email: 'giang@example.com', gender: 'female', customerType: 'potential', address: 'Vũng Tàu' },
    { fullName: 'Ngô Quang Hải', phone: '0909999999', email: 'hai@example.com', gender: 'male', customerType: 'regular', address: 'Quảng Ninh' },
    { fullName: 'Lý Thị Inh', phone: '0910000001', email: 'inh@example.com', gender: 'female', customerType: 'vip', address: 'Bình Dương' },
  ];

  const customers = [];
  for (const data of customersData) {
    const c = await Customer.create({
      ...data,
      assignedTo: Math.random() > 0.5 ? staff._id : staff2._id,
      createdBy: admin._id,
      note: 'Khách hàng được tạo từ seed script',
    });
    customers.push(c);
  }

  console.log('💬 Creating interactions...');
  const types = ['call', 'email', 'meeting', 'chat'];
  for (const c of customers.slice(0, 6)) {
    for (let i = 0; i < 3; i++) {
      await Interaction.create({
        customerId: c._id,
        staffId: Math.random() > 0.5 ? staff._id : staff2._id,
        type: types[Math.floor(Math.random() * types.length)],
        content: `Liên hệ lần ${i + 1} với khách hàng ${c.fullName} để tư vấn sản phẩm`,
        result: i % 2 === 0 ? 'Khách quan tâm, hẹn liên hệ lại' : 'Đã chốt đơn',
        nextFollowUpDate: new Date(Date.now() + (i + 1) * 86400000 * 3),
      });
    }
  }

  console.log('\n✅ Seed completed!\n');
  console.log('────────────────────────────────');
  console.log('  Admin:  username=admin   pass=admin123');
  console.log('  Staff:  username=staff   pass=staff123');
  console.log('  Staff2: username=staff2  pass=staff123');
  console.log('────────────────────────────────\n');
  await mongoose.connection.close();
  process.exit(0);
};

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
