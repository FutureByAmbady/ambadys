export const portfolio = {
  name: 'Ambady S',
  eyebrow: 'Junior Robotics Engineer · Edge AI & Full-Stack',
  roles: ['Junior Robotics Engineer', 'Edge AI & Full-Stack Developer'],
  heroDescription:
    'Junior Robotics Engineer at Sickle Innovations and B.Tech graduate in Robotics & AI—building autonomous hardware, ROS2 & edge vision pipelines, and real-time cloud dashboards.',
  about: [
    'I’m a Junior Robotics Engineer at Sickle Innovations Pvt. Ltd. and a B.Tech graduate in Robotics & Artificial Intelligence from Rajiv Gandhi Institute of Technology, Kottayam. Previously, I worked as a Robotics Software Development Intern at SahyaLabs LLP.',
    'My work spans the full robotics stack—from embedded mechatronics, ROS2/Gazebo simulations, and OpenCV/YOLO edge vision to FastAPI, React, and Cloudflare web dashboards.',
  ],
  stats: [
    { value: '1+', label: 'Years of experience' },
    { value: '10+', label: 'Projects completed' },
  ],
  socials: [
    { label: 'GitHub', href: 'https://github.com/FutureByAmbady', icon: 'github' },
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/ambady-s-112amb7012/', icon: 'linkedin' },
    { label: 'Email', href: 'mailto:ambady.112s@gmail.com?subject=Portfolio%20Contact', icon: 'mail' },
  ],
  focusAreas: [
    'Robotics & ROS2 Systems',
    'Edge Computer Vision (OpenCV / YOLO)',
    'Embedded & Mechatronic Integration',
    'Full-Stack Robotics Dashboards',
    'Human–Robot Interaction',
  ],
  skills: [
    {
      title: 'Programming',
      icon: 'code',
      color: 'yellow',
      items: ['Python', 'C++', 'Embedded C', 'MATLAB', 'JavaScript', 'HTML/CSS'],
    },
    {
      title: 'Robotics & Control',
      icon: 'robot',
      color: 'blue',
      items: ['ROS2', 'Gazebo', 'RViz', 'URDF/Xacro', 'TF2', 'Nav2', 'Webots', 'Godrift', 'PID', 'Inverse Kinematics'],
    },
    {
      title: 'AI & Vision',
      icon: 'brain',
      color: 'purple',
      items: ['OpenCV', 'YOLO', 'PyTorch', 'TensorFlow', 'SLAM', 'Sensor Fusion', 'Gesture & Emotion Recognition'],
    },
    {
      title: 'Embedded & Hardware',
      icon: 'chip',
      color: 'orange',
      items: ['Raspberry Pi 5', 'Arduino', 'STM32', 'ESP8266', 'PCB Design', 'LiDAR', 'IMU', 'Camera Module 3'],
    },
    {
      title: 'Cloud & Full-Stack',
      icon: 'globe',
      color: 'cyan',
      items: ['FastAPI', 'React', 'Node.js', 'Supabase', 'Cloudflare Pages/Workers', 'MongoDB'],
    },
    {
      title: 'Tools & CAD',
      icon: 'tools',
      color: 'slate',
      items: ['Git', 'GitHub', 'Linux', 'Docker', 'SolidWorks', 'AutoCAD', 'VS Code'],
    },
  ],
  projects: [
    {
      title: 'Smart Aphid Monitoring System & Entomologist Annotator',
      category: 'Robotics, Edge AI & Cloud',
      image: '/assets/aphid-monitoring.png',
      alt: 'Smart aphid monitoring system with camera-based field monitoring',
      description:
        'Automated sticky-sheet field trap on Raspberry Pi 5 + Camera Module 3 with closed-loop roller motor/encoder control, OpenCV/YOLO aphid detection, live telemetry dashboard, and a Cloudflare Pages dataset annotation platform with YOLO/ZIP export.',
      tags: ['Raspberry Pi 5', 'OpenCV', 'FastAPI', 'React', 'Supabase', 'Cloudflare'],
      href: 'https://github.com/FutureByAmbady/smart-aphid-monitoring-backend',
      linkLabel: 'View on GitHub',
    },
    {
      title: 'CAS-E: Campus Assistant Robot',
      category: 'Robotics & AI',
      image: '/assets/case.jpg',
      alt: 'CAS-E smart assistance robot prototype',
      description:
        'AI social assistive robot with emotion recognition, face tracking, voice/gesture interaction, and servo arm motion for real-time campus assistance.',
      tags: ['ROS2', 'Raspberry Pi', 'OpenCV', 'LLMs', 'Speech Recognition'],
      href: 'https://github.com/FutureByAmbady/cas-e',
      linkLabel: 'View on GitHub',
    },
    {
      title: '4-DOF Articulated Robotic Manipulator',
      category: 'Robotics & Vision',
      image: '/assets/manipulator.png',
      alt: 'Gesture-controlled robotic arm prototype',
      description:
        'Laser-cut 4-DOF arm with PWM servo control, inverse kinematics positioning, OpenCV gesture control, and a web monitoring UI.',
      tags: ['ROS2', 'OpenCV', 'Arduino', 'NodeMCU', 'Inverse Kinematics'],
      href: 'https://www.linkedin.com/posts/ambady-s-112amb7012_roboticsengineering-ai-miniproject-activity-7316865559235571712-lFDX',
      linkLabel: 'View on LinkedIn',
    },
    {
      title: 'Generative AI-Powered Resume Analyzer',
      category: 'AI Automation',
      image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      alt: 'Resume analysis workspace',
      description:
        'Automated batch screening of up to 100 resumes simultaneously, scoring GenAI/ML experience and exporting structured results to Excel.',
      tags: ['Python', 'Generative AI', 'Excel Automation'],
      href: 'https://github.com/FutureByAmbady/generative-resume-analyzer',
      linkLabel: 'View on GitHub',
    },
    {
      title: 'Autonomous Vacuum Bot',
      category: 'Embedded Robotics',
      image: '/assets/vacuum-cleaner.png',
      alt: 'Autonomous vacuum cleaning robot prototype',
      description:
        'Autonomous cleaning prototype built on Arduino Uno, combining ultrasonic sensing with obstacle-avoidance logic to navigate indoor spaces.',
      tags: ['Arduino', 'C++', 'Sensors'],
      href: 'https://www.linkedin.com/in/ambady-s-112amb7012/details/projects/',
      linkLabel: 'View on LinkedIn',
    },
    {
      title: 'Autonomous Search & Find Mission',
      category: 'ROS2 & Autonomous Navigation',
      image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?auto=format&fit=crop&w=800&q=80',
      alt: 'Autonomous robotics search and navigation mission',
      description:
        'End-to-end ROS2 and Gazebo autonomous mission integrating SLAM mapping, TF2 coordinate transforms, and OpenCV visual target detection for search-and-find navigation.',
      tags: ['ROS2', 'Gazebo', 'SLAM', 'OpenCV', 'TF2', 'Python'],
      href: 'https://github.com/FutureByAmbady',
      linkLabel: 'View on GitHub',
    },
    {
      title: 'Recipe Discovery Web App',
      category: 'Web Development',
      image: '/assets/recipe.jpg',
      alt: 'Recipe discovery web application',
      description:
        'Responsive recipe-discovery interface with dynamic content loading, search/filtering, and clean mobile-first interaction.',
      tags: ['HTML', 'CSS', 'JavaScript'],
      href: 'https://www.linkedin.com/in/ambady-s-112amb7012/details/projects/',
      linkLabel: 'View on LinkedIn',
    },
  ],
  experience: [
    {
      date: 'JUL 2026 – PRESENT',
      title: 'Junior Robotics Engineer',
      company: 'Sickle Innovations Private Limited · Hyderabad, India',
      category: 'Robotics & Automation',
      description:
        'Developing robotics and automation products spanning embedded systems, sensors, actuators, and mechatronic integration. Supporting prototype development, hardware-software integration, testing, and field validation.',
    },
    {
      date: 'MAR 2026 – OCT 2026',
      title: 'Robotics Software Development Intern',
      company: 'SahyaLabs LLP · Trivandrum, India (Remote)',
      category: 'ROS2 & Simulation',
      description:
        'Built ROS2/Gazebo/Webots/Godrift multi-robot simulations with LiDAR, IMU, camera, URDF/Xacro, and TF2 pipelines. Integrated robotic platforms with modern full-stack web dashboards for real-time monitoring and control.',
    },
    {
      date: 'MAY 2024 – DEC 2024',
      title: 'MERN Stack Development Apprentice',
      company: 'Full Stack Developer Academy · Kochi, India',
      category: 'Full-Stack Web',
      description:
        'Built responsive MERN-stack web applications and REST APIs; awarded a 40% merit scholarship by Frugal Scientific Pvt Ltd.',
    },
    {
      date: 'MAR 2023 – MAY 2023',
      title: 'Artificial Intelligence Trainee',
      company: 'Teachnook · Remote',
      category: 'Machine Learning',
      description:
        'Developed sentiment analysis models achieving 90% accuracy, automating workflows and reducing manual effort by 50%.',
    },
  ],
  education: {
    degree: 'B.Tech in Robotics and Artificial Intelligence',
    institution: 'Rajiv Gandhi Institute of Technology (GEC), Kottayam',
    period: 'NOV 2022 – MAY 2026',
    description: 'CGPC Representative (2024–2025).',
  },
  certifications: [
    'IIT Madras IoT with Robotics (Jan 2024)',
    'IIST UAV Workshop (Mar 2024)',
    'My Equation ROBO-AI Industrial Training (Feb 2024)',
    'TechMaghi Embedded Systems Professional (May 2023)',
  ],
}
