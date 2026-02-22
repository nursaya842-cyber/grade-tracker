-- Basic tables setup based on PRD

CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text,
  role text, -- 'student', 'teacher', 'admin'
  full_name text,
  created_at timestamp DEFAULT now()
);

CREATE TABLE IF NOT EXISTS student_profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id uuid REFERENCES users(id),
  student_id text,
  faculty text,
  course integer,
  group_name text,
  gpa decimal,
  attendance_rate decimal,
  engagement_score integer,
  academic_health_score integer,
  risk_level text -- 'high', 'medium', 'low'
);

CREATE TABLE IF NOT EXISTS recommendations (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid REFERENCES student_profiles(id),
  type text, -- 'academic', 'social', 'administrative'
  title text,
  description text,
  priority integer,
  status text DEFAULT 'pending', -- 'pending', 'completed', 'dismissed'
  created_at timestamp DEFAULT now(),
  due_date timestamp
);

CREATE TABLE IF NOT EXISTS attendance_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid REFERENCES student_profiles(id),
  date date,
  subject text,
  status text -- 'present', 'absent', 'late'
);

CREATE TABLE IF NOT EXISTS grades (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid REFERENCES student_profiles(id),
  subject text,
  grade integer,
  date date,
  semester text
);

CREATE TABLE IF NOT EXISTS activities (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_id uuid REFERENCES student_profiles(id),
  activity_type text,
  title text,
  date timestamp DEFAULT now()
);

CREATE TABLE IF NOT EXISTS faculty_metrics (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  faculty text,
  course integer,
  avg_health_score decimal,
  avg_engagement decimal,
  risk_count integer,
  updated_at timestamp DEFAULT now()
);

-- Mock Data Insertion
-- Insert mock users (students)
INSERT INTO users (id, email, role, full_name) VALUES 
('11111111-1111-1111-1111-111111111111', 'student1@ktbu.edu', 'student', 'Alice Smith'),
('22222222-2222-2222-2222-222222222222', 'student2@ktbu.edu', 'student', 'Bob Jones'),
('33333333-3333-3333-3333-333333333333', 'student3@ktbu.edu', 'student', 'Charlie Brown')
ON CONFLICT (id) DO NOTHING;

-- Insert mock student profiles
INSERT INTO student_profiles (id, user_id, student_id, faculty, course, group_name, gpa, attendance_rate, engagement_score, academic_health_score, risk_level) VALUES
('44444444-4444-4444-4444-444444444444', '11111111-1111-1111-1111-111111111111', 'S001', 'IT', 2, 'IT-201', 3.8, 95.0, 85, 92, 'low'),
('55555555-5555-5555-5555-555555555555', '22222222-2222-2222-2222-222222222222', 'S002', 'Business', 3, 'BUS-301', 2.4, 65.0, 40, 55, 'high'),
('66666666-6666-6666-6666-666666666666', '33333333-3333-3333-3333-333333333333', 'S003', 'Law', 1, 'LAW-101', 3.0, 80.0, 60, 75, 'medium')
ON CONFLICT (id) DO NOTHING;

-- Insert mock recommendations
INSERT INTO recommendations (student_id, type, title, description, priority, status) VALUES
('44444444-4444-4444-4444-444444444444', 'social', 'Join the Hackathon', 'You have high engagement. Join the upcoming KTBU hackathon!', 3, 'pending'),
('55555555-5555-5555-5555-555555555555', 'academic', 'Urgent: Academic Intervation Required', 'Schedule meeting with academic advisor due to low GPA.', 5, 'pending'),
('66666666-6666-6666-6666-666666666666', 'administrative', 'Submit Insurance Documents', 'Please submit your health insurance documents by next week.', 2, 'pending');

-- Insert mock attendance
INSERT INTO attendance_records (student_id, date, subject, status) VALUES
('44444444-4444-4444-4444-444444444444', CURRENT_DATE - INTERVAL '1 day', 'Algorithms', 'present'),
('44444444-4444-4444-4444-444444444444', CURRENT_DATE - INTERVAL '2 days', 'Databases', 'present'),
('55555555-5555-5555-5555-555555555555', CURRENT_DATE - INTERVAL '1 day', 'Marketing', 'absent'),
('55555555-5555-5555-5555-555555555555', CURRENT_DATE - INTERVAL '2 days', 'Finance', 'late'),
('66666666-6666-6666-6666-666666666666', CURRENT_DATE - INTERVAL '1 day', 'Civil Law', 'present');

-- Insert mock grades
INSERT INTO grades (student_id, subject, grade, date, semester) VALUES
('44444444-4444-4444-4444-444444444444', 'Algorithms', 95, CURRENT_DATE - INTERVAL '10 days', 'Fall 2023'),
('44444444-4444-4444-4444-444444444444', 'Databases', 92, CURRENT_DATE - INTERVAL '5 days', 'Fall 2023'),
('55555555-5555-5555-5555-555555555555', 'Marketing', 65, CURRENT_DATE - INTERVAL '10 days', 'Fall 2023'),
('66666666-6666-6666-6666-666666666666', 'Civil Law', 80, CURRENT_DATE - INTERVAL '10 days', 'Fall 2023');

-- Insert mock activities
INSERT INTO activities (student_id, activity_type, title) VALUES
('44444444-4444-4444-4444-444444444444', 'club_meeting', 'Attended AI Club Meeting'),
('66666666-6666-6666-6666-666666666666', 'seminar', 'Attended Law Seminar');
