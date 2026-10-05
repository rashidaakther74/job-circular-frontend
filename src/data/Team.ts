export interface TeamMember {
    id: string;
    name: string;
    role: string;
    focus: string;
    image?: string;
    github?: string;
    linkedin?: string;
}

export const teamMembers: TeamMember[] = [
    {
        id: '1',
        name: 'Md. Masum Ahmed',
        role: 'Product Manager',
        focus: 'Strategic Planning, Technology Direction & Code Quality',
        image: '/team/pic1.png',
        github: 'https://github.com/masum362',
        linkedin: 'https://www.linkedin.com/in/masum362',
    },
    {
        id: '2',
        name: 'Rakib Hussain',
        role: 'Full-Stack Engineer',
        focus: 'Database Design, Backend Services & Server Architecture',
        image: '/team/pic2.png',
        github: 'https://github.com/iamrakibhussain',
        linkedin: 'https://www.linkedin.com/in/rakibhussain313',
    },
    {
        id: '3',
        name: 'Rashida Akter',
        role: 'Full-Stack Engineer',
        focus: 'Frontend Engineering, User Interface Design & API Integrations',
        image: '/team/pic3.png',
        github: 'https://github.com/rashidaakther74',
        linkedin: 'https://www.linkedin.com/in/rashida-akther-2014503a2/',
    },
];