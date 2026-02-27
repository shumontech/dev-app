import TeamCard from '@/components/TeamCard';
import Title from '@/components/Title';
import React from 'react';

const Page = () => {
    const developers = [
  {
    "id": 1,
    "name": "Arif Shumon",
    "designation": "Full Stack Developer",
    "experience": "4 Years",
    "image": "https://randomuser.me/api/portraits/men/11.jpg",
    "skills": ["React", "Next.js", "Node.js", "MongoDB", "Tailwind CSS"]
  },
  {
    "id": 2,
    "name": "Rahim Uddin",
    "designation": "Frontend Developer",
    "experience": "3 Years",
    "image": "https://randomuser.me/api/portraits/men/21.jpg",
    "skills": ["HTML", "CSS", "JavaScript", "React", "Tailwind"]
  },
  {
    "id": 3,
    "name": "Nusrat Jahan",
    "designation": "UI/UX Designer",
    "experience": "2 Years",
    "image": "https://randomuser.me/api/portraits/women/31.jpg",
    "skills": ["Figma", "Adobe XD", "UI Design", "UX Research", "Prototyping"]
  },
  {
    "id": 4,
    "name": "Tanvir Hasan",
    "designation": "Backend Developer",
    "experience": "5 Years",
    "image": "https://randomuser.me/api/portraits/men/41.jpg",
    "skills": ["Node.js", "Express", "PostgreSQL", "MongoDB", "API Design"]
  },
  {
    "id": 5,
    "name": "Sadia Akter",
    "designation": "Frontend Engineer",
    "experience": "2.5 Years",
    "image": "https://randomuser.me/api/portraits/women/51.jpg",
    "skills": ["React", "Next.js", "Tailwind CSS", "TypeScript"]
  },
  {
    "id": 6,
    "name": "Mehedi Hasan",
    "designation": "DevOps Engineer",
    "experience": "4 Years",
    "image": "https://randomuser.me/api/portraits/men/61.jpg",
    "skills": ["Docker", "AWS", "CI/CD", "Nginx", "Linux"]
  },
  {
    "id": 7,
    "name": "Farzana Rahman",
    "designation": "QA Engineer",
    "experience": "3 Years",
    "image": "https://randomuser.me/api/portraits/women/71.jpg",
    "skills": ["Manual Testing", "Automation", "Cypress", "Jest", "Test Planning"]
  },
  {
    "id": 8,
    "name": "Imran Hossain",
    "designation": "Mobile App Developer",
    "experience": "4 Years",
    "image": "https://randomuser.me/api/portraits/men/81.jpg",
    "skills": ["React Native", "Flutter", "Firebase", "API Integration"]
  }
]
    return (
        <div>
            <Title>Welcome to the services section of the employees</Title>
            <div className='grid  md:grid-cols-3 gap-5 p-5'>
                {
                    developers.map(developer => (

                        <TeamCard key={developer.id} person={developer}></TeamCard>
                    ))
                }
            </div>
        </div>
        
    );
};

export default Page;