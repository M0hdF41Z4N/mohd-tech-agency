require('dotenv').config();
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');

const User = require('./models/User');
const Service = require('./models/Service');
const Project = require('./models/Project');
const ServiceRequest = require('./models/ServiceRequest');
const Message = require('./models/Message');

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/management-portal';

const seedData = async () => {
    try {
        await mongoose.connect(MONGODB_URI);
        console.log('Connected to MongoDB for seeding sample data...');

        // Clear existing data (except admin if we wanted to keep it, but for a clean seed we'll clear everything)
        console.log('Clearing existing data...');
        await User.deleteMany({});
        await Service.deleteMany({});
        await Project.deleteMany({});
        await ServiceRequest.deleteMany({});
        await Message.deleteMany({});

        // 1. Create Users
        console.log('Creating users...');

        // Hash password once to use for all users to speed up seeding
        const hashedPassword = await bcrypt.hash('Password123!', 12);

        const usersToCreate = [
            // Admin
            {
                name: 'Super Admin',
                email: 'admin@mohd.tech',
                password: hashedPassword,
                role: 'admin',
                isActive: true
            },
            // Employees
            {
                name: 'Sarah Engineer',
                email: 'sarah@mohd.tech',
                password: hashedPassword,
                role: 'employee',
                designation: 'Senior Frontend Developer',
                phone: '+1 234 567 8900',
                isActive: true
            },
            {
                name: 'Michael Backend',
                email: 'michael@mohd.tech',
                password: hashedPassword,
                role: 'employee',
                designation: 'Backend Systems Engineer',
                phone: '+1 234 567 8901',
                isActive: true
            },
            {
                name: 'Emma Designer',
                email: 'emma@mohd.tech',
                password: hashedPassword,
                role: 'employee',
                designation: 'UX/UI Designer',
                phone: '+1 234 567 8902',
                isActive: true
            },
            // Clients
            {
                name: 'John Acme',
                email: 'john@acmecorp.com',
                password: hashedPassword,
                role: 'client',
                companyName: 'Acme Corporation',
                phone: '+1 987 654 3210',
                isActive: true
            },
            {
                name: 'Jane Wayne',
                email: 'jane@wayneenterprises.com',
                password: hashedPassword,
                role: 'client',
                companyName: 'Wayne Enterprises',
                phone: '+1 987 654 3211',
                isActive: true
            }
        ];

        // We can use User.insertMany, but since we have a pre-save hook that hashes passwords,
        // and we already hashed them, we should bypass the pre-save hook by using insertMany
        // Or we can just use create but not hash in the hook if already hashed.
        // Actually, since the User model hashes on save, let's just use create with plain text for simplicity
        // But then it's slow. Let's just create them one by one.

        // Wait, since we already fixed the User model to hash passwords, 
        // let's pass plain text passwords to `User.create` so the hook handles it properly.
        const rawUsersToCreate = usersToCreate.map(u => ({ ...u, password: 'Password123!' }));

        const createdUsers = await Promise.all(rawUsersToCreate.map(u => User.create(u)));

        const admin = createdUsers.find(u => u.role === 'admin');
        const employees = createdUsers.filter(u => u.role === 'employee');
        const clients = createdUsers.filter(u => u.role === 'client');

        console.log(`Created 1 Admin, ${employees.length} Employees, ${clients.length} Clients.`);

        // 2. Create Services
        console.log('Creating services...');
        const servicesToCreate = [
            {
                name: 'Full Stack Web Development',
                description: 'End-to-end custom web application development using modern MERN stack.',
                createdBy: admin._id,
                isActive: true
            },
            {
                name: 'Mobile App Development',
                description: 'Native iOS and Android application development using React Native.',
                createdBy: admin._id,
                isActive: true
            },
            {
                name: 'UI/UX Design UI/UX Design',
                description: 'Comprehensive user interface and experience design, including wireframes and prototyping.',
                createdBy: admin._id,
                isActive: true
            },
            {
                name: 'Cloud Infrastructure Setup',
                description: 'AWS/GCP/Azure architecture design, deployment, and optimization.',
                createdBy: admin._id,
                isActive: true
            }
        ];

        const services = await Promise.all(servicesToCreate.map(s => Service.create(s)));

        // 3. Create Service Requests
        console.log('Creating service requests...');
        const requestsToCreate = [
            {
                client: clients[0]._id, // John Acme
                service: services[0]._id, // Web Dev
                description: 'Need a new e-commerce platform for our retail products.',
                status: 'approved',
                reviewedBy: admin._id,
                reviewedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) // 7 days ago
            },
            {
                client: clients[0]._id, // John Acme
                service: services[2]._id, // UI/UX
                description: 'Redesign of our internal employee portal required.',
                status: 'pending'
            },
            {
                client: clients[1]._id, // Jane Wayne
                service: services[1]._id, // Mobile App
                description: 'Enterprise resource planning mobile application for our field agents.',
                status: 'approved',
                reviewedBy: admin._id,
                reviewedAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000) // 14 days ago
            },
            {
                client: clients[1]._id, // Jane Wayne
                service: services[3]._id, // Cloud
                description: 'Migration of our legacy databases to AWS.',
                status: 'rejected',
                reviewedBy: admin._id,
                reviewedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000) // 2 days ago
            }
        ];

        const serviceRequests = await Promise.all(requestsToCreate.map(r => ServiceRequest.create(r)));

        // 4. Create Projects
        console.log('Creating projects...');
        const projectsToCreate = [
            {
                name: 'Acme E-Commerce Platform',
                description: 'Building a scalable e-commerce platform with Node.js and React.',
                client: clients[0]._id,
                assignedEmployees: [employees[0]._id, employees[1]._id], // Sarah & Michael
                status: 'in-progress',
                serviceRequest: serviceRequests[0]._id,
                createdBy: admin._id
            },
            {
                name: 'Wayne Field Agent App',
                description: 'React Native mobile application for real-time data syncing from the field.',
                client: clients[1]._id,
                assignedEmployees: [employees[0]._id, employees[2]._id], // Sarah & Emma
                status: 'completed',
                serviceRequest: serviceRequests[2]._id,
                createdBy: admin._id
            },
            {
                name: 'Internal Admin Dashboard',
                description: 'A new internal tool for managing Wayne Enterprises operations.',
                client: clients[1]._id,
                assignedEmployees: [employees[1]._id], // Michael
                status: 'pending',
                createdBy: admin._id
            }
        ];

        const projects = await Promise.all(projectsToCreate.map(p => Project.create(p)));

        // Update the approved service requests with their corresponding project IDs
        await ServiceRequest.findByIdAndUpdate(serviceRequests[0]._id, { project: projects[0]._id });
        await ServiceRequest.findByIdAndUpdate(serviceRequests[2]._id, { project: projects[1]._id });

        // 5. Create Messages
        console.log('Creating messages...');
        const messagesToCreate = [
            // Admin <-> Employee
            { sender: admin._id, receiver: employees[0]._id, content: 'Hi Sarah, are you available for the Acme project?', isRead: true },
            { sender: employees[0]._id, receiver: admin._id, content: 'Yes, I can start on Monday.', isRead: true },

            // Admin <-> Client
            { sender: clients[0]._id, receiver: admin._id, content: 'When can we expect the first draft of the e-commerce site?', isRead: false },

            // Client <-> Employee (Sarah works on John Acme's project)
            { sender: employees[0]._id, receiver: clients[0]._id, content: 'Hi John, I am the lead frontend dev for your project. Could you share the brand assets?', isRead: true },
            { sender: clients[0]._id, receiver: employees[0]._id, content: 'Sure, I will email them to you shortly.', isRead: false },

            // Client <-> Employee (Emma works on Wayne's project)
            { sender: clients[1]._id, receiver: employees[2]._id, content: 'The new designs look fantastic, Emma. Exactly what we wanted.', isRead: true },
            { sender: employees[2]._id, receiver: clients[1]._id, content: 'Thank you! Glad you like them. We will proceed to the next phase.', isRead: true }
        ];

        // Add some random dates to messages to make them look realistic
        const now = new Date();
        for (let i = 0; i < messagesToCreate.length; i++) {
            messagesToCreate[i].createdAt = new Date(now.getTime() - (10 - i) * 60 * 60 * 1000); // spread over last 10 hours
        }

        await Message.insertMany(messagesToCreate);

        console.log('\n✅ Sample data seeded successfully!\n');
        console.log('--- TEST ACCOUNTS (Password for all: Password123!) ---');
        console.log('Admin:', admin.email);
        console.log('Employee:', employees[0].email);
        console.log('Client:', clients[0].email);
        console.log('-----------------------------------------------------\n');

        process.exit(0);
    } catch (err) {
        console.error('❌ Seeding failed:', err);
        process.exit(1);
    }
};

seedData();
