import securityPhoto from '../assets/service-security-cctv.jpg';
import housekeepingPhoto from '../assets/service-housekeeping.jpg';
import maintenancePhoto from '../assets/gallery-surveillance-ops.jpg';

export const SERVICE_CATEGORIES = [
  {
    id: 'security-services',
    title: 'Security & Safety',
    subtitle: 'Security Guards & Premises Protection',
    selectValue: 'Security & Safety',
    iconName: 'shield',
    image: securityPhoto,
    imageAlt:
      'Commercial CCTV surveillance cameras mounted on a modern office building exterior',
    description:
      'Trained security personnel and protection services tailored for industrial plants, corporate offices, and residential communities.',
    summaryFeatures: [
      'Factory / Industrial Establishments Security Guards',
      'Apartment Security Guards',
      'Residential Society Security Guards',
      'Office Security Guards',
      'Access Control & Visitor Management',
      'CCTV Surveillance & Safety Monitoring',
    ],
    allFeatures: [
      'Factory / Industrial Establishments Security Guards',
      'Apartment Security Guards',
      'Residential Society Security Guards',
      'Office Security Guards',
      'Access Control & Visitor Management',
      'CCTV Surveillance & Safety Monitoring',
    ],
  },
  {
    id: 'house-keeping',
    title: 'Cleaning & House Keeping',
    subtitle: 'Commercial & Facility Housekeeping',
    selectValue: 'House Keeping & Cleaning',
    iconName: 'building',
    image: housekeepingPhoto,
    imageAlt:
      'Uniformed commercial housekeeping staff cleaning glass doors in an office lobby',
    description:
      'Reliable housekeeping solutions to maintain clean, hygienic, and well-organised residential and commercial environments.',
    summaryFeatures: [
      'Commercial Housekeeping',
      'Floor and Surface Cleaning',
      'Washroom Maintenance',
      'General Facility Cleaning',
    ],
    allFeatures: [
      'Commercial Housekeeping',
      'Floor and Surface Cleaning',
      'Washroom Maintenance',
      'General Facility Cleaning',
    ],
  },
  {
    id: 'facility-maintenance',
    title: 'Facility Maintenance',
    subtitle: 'Preventive Upkeep & Technical Support',
    selectValue: 'Facility Maintenance',
    iconName: 'wrench',
    image: maintenancePhoto,
    imageAlt:
      'Facility operations coordinator reviewing building floor plans and infrastructure systems',
    description:
      'Proactive building maintenance and technical support services to ensure uninterrupted utility operations, equipment reliability, and well-kept premises.',
    summaryFeatures: [
      'Electrical Maintenance & Power Distribution Support',
      'Plumbing & Water Supply Upkeep',
      'STP Maintenance',
      'Preventive Facility & Safety Inspections',
      'Generator, Lift & Utility Coordination',
      'Landscaping & Outdoor Grounds Upkeep',
    ],
    allFeatures: [
      'Electrical Maintenance & Power Distribution Support',
      'Plumbing & Water Supply Upkeep',
      'STP Maintenance',
      'Preventive Facility & Safety Inspections',
      'Generator, Lift & Utility Coordination',
      'Landscaping & Outdoor Grounds Upkeep',
    ],
  },
];
