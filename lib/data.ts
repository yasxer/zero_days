
import { Smartphone, Shield, PenTool, Cpu, Server, Globe, Lock, Layout, Wifi, HardDrive, type LucideIcon } from 'lucide-react';

export const departments = [
  {
    id: 'web-mobile',
    title: 'Web & Mobile',
    description: 'Cutting-edge web and mobile applications tailored to your business needs.',
    icon: 'Smartphone',
    services: ['React & Next.js Development', 'iOS & Android Apps', 'PWA', 'UI/UX Implementation'],
    estimatedEffort: ['Small App: 2-4 weeks', 'Enterprise Platform: 3-6 months']
  },
  {
    id: 'cyber-security',
    title: 'Cyber Security',
    description: 'Comprehensive security audits and protection for your digital infrastructure.',
    icon: 'Shield',
    services: ['Penetration Testing', 'Security Audits', 'Incident Response', 'Compliance Consulting'],
    estimatedEffort: ['Audit: 1-2 weeks', 'Full Protection Suite: 1-3 months']
  },
  {
    id: 'design',
    title: 'Design',
    description: 'Creative and user-centric design solutions for web, mobile, and print.',
    icon: 'PenTool',
    services: ['Brand Identity', 'UI/UX Design', 'Prototyping', 'Design Systems'],
    estimatedEffort: ['Logo: 1 week', 'Full Brand Identity: 4-6 weeks']
  },
  {
    id: 'hardware',
    title: 'Hardware',
    description: 'Custom hardware solutions and IT infrastructure setup.',
    icon: 'Cpu',
    services: ['Server Setup', 'Network Infrastructure', 'Custom Workstations', 'IoT Devices'],
    estimatedEffort: ['Setup: 3-5 days', 'Custom Build: 2-4 weeks']
  }
];

export const iconMap: Record<string, LucideIcon> = {
  Smartphone,
  Shield,
  PenTool,
  Cpu,
  Server,
  Globe,
  Lock,
  Layout,
  Wifi,
  HardDrive
};
