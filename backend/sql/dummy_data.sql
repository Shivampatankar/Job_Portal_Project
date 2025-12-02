-- Dummy Data for Talent Spot Platform

-- Insert Users (Clients and Freelancers)
INSERT INTO users (name, email, password_hash, role, bio, skills, created_at) VALUES
-- Clients
('Rajesh Sharma', 'rajesh@techcorp.com', '$2b$10$example1hash', 'client', 'CEO of TechCorp, looking for talented developers', NULL, NOW()),
('Priya Patel', 'priya@startupindia.com', '$2b$10$example2hash', 'client', 'Startup founder seeking creative professionals', NULL, NOW()),
('Amit Kumar', 'amit@digitalagency.com', '$2b$10$example3hash', 'client', 'Digital marketing agency owner', NULL, NOW()),
('Sneha Gupta', 'sneha@ecommerce.in', '$2b$10$example4hash', 'client', 'E-commerce business owner', NULL, NOW()),

-- Freelancers
('Arjun Singh', 'arjun.dev@gmail.com', '$2b$10$example5hash', 'freelancer', 'Full-stack developer with 5+ years experience', 'React, Node.js, MongoDB, Python', NOW()),
('Kavya Reddy', 'kavya.design@gmail.com', '$2b$10$example6hash', 'freelancer', 'UI/UX Designer specializing in mobile apps', 'Figma, Adobe XD, Sketch, Photoshop', NOW()),
('Rohit Mehta', 'rohit.writer@gmail.com', '$2b$10$example7hash', 'freelancer', 'Content writer and digital marketer', 'SEO, Content Writing, Social Media', NOW()),
('Ananya Joshi', 'ananya.data@gmail.com', '$2b$10$example8hash', 'freelancer', 'Data scientist and ML engineer', 'Python, TensorFlow, SQL, Power BI', NOW()),
('Vikram Yadav', 'vikram.mobile@gmail.com', '$2b$10$example9hash', 'freelancer', 'Mobile app developer', 'Flutter, React Native, Swift, Kotlin', NOW()),
('Pooja Agarwal', 'pooja.graphic@gmail.com', '$2b$10$example10hash', 'freelancer', 'Graphic designer and brand strategist', 'Illustrator, Photoshop, Branding, Logo Design', NOW());

-- Insert Jobs
INSERT INTO jobs (title, description, category, budget_min, budget_max, location, status, client_id, created_at) VALUES
('E-commerce Website Development', 'Need a complete e-commerce website with payment gateway integration. Should support multiple vendors and have admin panel.', 'Web Development', 50000, 80000, 'Mumbai', 'open', 1, NOW()),
('Mobile App UI/UX Design', 'Looking for modern and intuitive UI/UX design for a fitness tracking mobile app. Need complete wireframes and prototypes.', 'Design', 25000, 40000, 'Bangalore', 'open', 2, NOW()),
('Content Writing for Tech Blog', 'Need 20 high-quality articles on latest technology trends. Each article should be 1000+ words with SEO optimization.', 'Content Writing', 15000, 25000, 'Remote', 'open', 3, NOW()),
('Data Analysis Dashboard', 'Create an interactive dashboard for sales data analysis using Python and visualization libraries.', 'Data Science', 35000, 50000, 'Delhi', 'open', 4, NOW()),
('Social Media Marketing Campaign', 'Plan and execute a 3-month social media marketing campaign for a new product launch.', 'Marketing', 20000, 35000, 'Pune', 'open', 1, NOW()),
('React Native Mobile App', 'Develop a cross-platform mobile app for food delivery service with real-time tracking.', 'Mobile Development', 60000, 90000, 'Hyderabad', 'open', 2, NOW()),
('Logo and Brand Identity Design', 'Create complete brand identity including logo, business cards, letterhead for a new startup.', 'Design', 10000, 20000, 'Chennai', 'open', 3, NOW()),
('WordPress Website Redesign', 'Redesign existing WordPress website with modern look and better user experience.', 'Web Development', 15000, 25000, 'Kolkata', 'closed', 4, NOW());

-- Insert Applications
INSERT INTO applications (job_id, freelancer_id, cover_letter, proposed_budget, status, created_at) VALUES
(1, 5, 'I have 5+ years of experience in e-commerce development. I have built similar platforms using React and Node.js with payment gateway integration.', 65000, 'pending', NOW()),
(1, 9, 'Mobile-first approach specialist. I can create a responsive e-commerce platform with excellent mobile experience.', 70000, 'pending', NOW()),
(2, 6, 'UI/UX designer with expertise in fitness apps. I have designed 10+ mobile apps with great user engagement.', 32000, 'accepted', NOW()),
(2, 10, 'Brand-focused designer who understands fitness industry. I can create designs that motivate users to stay active.', 35000, 'pending', NOW()),
(3, 7, 'Experienced tech writer with SEO expertise. I have written 200+ articles for major tech publications.', 20000, 'pending', NOW()),
(4, 8, 'Data scientist with 4+ years experience. I specialize in creating interactive dashboards using Python and Plotly.', 42000, 'pending', NOW()),
(5, 7, 'Digital marketing expert with proven track record. I have managed campaigns for 50+ brands with great ROI.', 28000, 'accepted', NOW()),
(6, 5, 'Full-stack developer with React Native expertise. I have built 15+ mobile apps with real-time features.', 75000, 'pending', NOW()),
(6, 9, 'Mobile development specialist. I focus on performance optimization and smooth user experience.', 80000, 'pending', NOW()),
(7, 6, 'Creative designer with strong branding background. I have created brand identities for 100+ startups.', 15000, 'pending', NOW()),
(8, 5, 'WordPress expert with design skills. I have redesigned 50+ websites with improved conversion rates.', 20000, 'completed', NOW());

-- Insert Ratings
INSERT INTO ratings (rater_id, rated_user_id, job_id, rating, review, created_at) VALUES
(2, 6, 2, 5, 'Excellent work! Kavya delivered amazing UI/UX designs that exceeded our expectations. Very professional and responsive.', NOW()),
(1, 7, 5, 4, 'Good marketing campaign execution. Rohit showed great creativity and delivered results on time. Recommended!', NOW()),
(4, 5, 8, 5, 'Outstanding WordPress development work. Arjun transformed our old website into a modern, fast-loading site. Highly recommended!', NOW()),
(6, 2, 2, 5, 'Great client to work with. Clear requirements and prompt payments. Looking forward to future projects.', NOW()),
(7, 1, 5, 4, 'Professional client with realistic expectations. Good communication throughout the project.', NOW()),
(5, 4, 8, 5, 'Excellent client! Very supportive and understanding. Made the project enjoyable to work on.', NOW());