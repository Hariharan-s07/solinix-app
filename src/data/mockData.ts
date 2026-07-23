import { Ionicons } from '@expo/vector-icons';

export const mockServices = [
  {
    id: '1',
    title: 'Custom Software Development',
    description: 'Scalable software solutions tailored to your business requirements.',
    icon: 'code-slash' as keyof typeof Ionicons.glyphMap,
  },
  {
    id: '2',
    title: 'Website Development',
    description: 'Responsive, fast and SEO-friendly websites that drive results.',
    icon: 'globe-outline' as keyof typeof Ionicons.glyphMap,
  },
  {
    id: '3',
    title: 'Mobile App Development',
    description: 'Android, iOS & cross-platform apps with seamless user experiences.',
    icon: 'phone-portrait-outline' as keyof typeof Ionicons.glyphMap,
  },
  {
    id: '4',
    title: 'UI/UX Design',
    description: 'Creative and intuitive designs that enhance engagement.',
    icon: 'color-palette-outline' as keyof typeof Ionicons.glyphMap,
  },
  {
    id: '5',
    title: 'Digital Marketing',
    description: 'Result-driven marketing strategies to grow your brand and leads.',
    icon: 'megaphone-outline' as keyof typeof Ionicons.glyphMap,
  },
  {
    id: '6',
    title: 'Cloud & Maintenance',
    description: 'Secure hosting, cloud deployment and ongoing support.',
    icon: 'cloud-done-outline' as keyof typeof Ionicons.glyphMap,
  },
];

export const mockProducts = [
  {
    id: '1',
    name: 'PGMove.in',
    tagline: 'Rental Platform',
    features: ['Property Listings', 'Lead Management', 'Owner Dashboard', 'Search'],
    icon: 'home-outline' as keyof typeof Ionicons.glyphMap,
  },
  {
    id: '2',
    name: 'Stayzzy.in',
    tagline: 'Tenant Management',
    features: ['Digital Rental Agreement', 'Occupancy Management', 'Maintenance', 'Mobile App'],
    icon: 'business-outline' as keyof typeof Ionicons.glyphMap,
  },
  {
    id: '3',
    name: 'HRMS',
    tagline: 'Coming Soon',
    features: ['Employee Management', 'Attendance', 'Payroll', 'Recruitment', 'Analytics'],
    icon: 'people-outline' as keyof typeof Ionicons.glyphMap,
  },
];

export const mockStats = [
  { id: '1', label: 'Happy Clients', value: '50+' },
  { id: '2', label: 'Projects Delivered', value: '25+' },
  { id: '3', label: 'Products Built', value: '5+' },
  { id: '4', label: 'Client Satisfaction', value: '100%' },
];
