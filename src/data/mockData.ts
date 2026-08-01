import { Ionicons } from '@expo/vector-icons';

export const mockServices = [
  {
    id: '1',
    title: 'Custom Software Development',
    description: 'Scalable software solutions tailored to your business requirements.',
    icon: 'code-slash' as keyof typeof Ionicons.glyphMap,
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: '2',
    title: 'Website Development',
    description: 'Responsive, fast and SEO-friendly websites that drive results.',
    icon: 'globe-outline' as keyof typeof Ionicons.glyphMap,
    image: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: '3',
    title: 'Mobile App Development',
    description: 'Android, iOS & cross-platform apps with seamless user experiences.',
    icon: 'phone-portrait-outline' as keyof typeof Ionicons.glyphMap,
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: '4',
    title: 'UI/UX Design',
    description: 'Creative and intuitive designs that enhance engagement.',
    icon: 'color-palette-outline' as keyof typeof Ionicons.glyphMap,
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: '5',
    title: 'Digital Marketing',
    description: 'Result-driven marketing strategies to grow your brand and leads.',
    icon: 'megaphone-outline' as keyof typeof Ionicons.glyphMap,
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=600&q=80',
  },
  {
    id: '6',
    title: 'Cloud & Maintenance',
    description: 'Secure hosting, cloud deployment and ongoing support.',
    icon: 'cloud-done-outline' as keyof typeof Ionicons.glyphMap,
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80',
  },
];

export const mockProducts = [
  {
    id: '1',
    name: 'PGMove.in',
    tagline: 'Rental Platform',
    description: 'A comprehensive platform for finding, booking, and managing rental properties with ease.',
    features: ['Property Listings', 'Lead Management', 'Owner Dashboard', 'Search'],
    icon: 'home-outline' as keyof typeof Ionicons.glyphMap,
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: 'https://pgmove.in/'
  },
  {
    id: '2',
    name: 'Stayzzy.in',
    tagline: 'Tenant Management',
    description: 'Streamline your tenant operations from digital agreements to rent collection and maintenance.',
    features: ['Digital Rental Agreement', 'Occupancy Management', 'Maintenance', 'Mobile App'],
    icon: 'business-outline' as keyof typeof Ionicons.glyphMap,
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: 'https://stayzzy.in/'
  },
  {
    id: '3',
    name: 'HRMS',
    tagline: 'Coming Soon',
    description: 'An all-in-one human resource management system for payroll, attendance, and recruitment.',
    features: ['Employee Management', 'Attendance', 'Payroll', 'Recruitment', 'Analytics'],
    icon: 'people-outline' as keyof typeof Ionicons.glyphMap,
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    link: null
  },
];

export const mockStats = [
  { id: '1', label: 'Happy Clients', value: '50+' },
  { id: '2', label: 'Projects Delivered', value: '25+' },
  { id: '3', label: 'Products Built', value: '5+' },
  { id: '4', label: 'Client Satisfaction', value: '100%' },
];
