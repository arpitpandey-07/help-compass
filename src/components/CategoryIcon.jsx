import {
  BookOpen,
  Building2,
  MapPin,
  Laptop,
  FileText,
  HelpCircle,
} from 'lucide-react';

const ICON_MAP = {
  BookOpen,
  Building2,
  MapPin,
  Laptop,
  FileText,
  HelpCircle,
};

export default function CategoryIcon({ name, className = 'w-5 h-5' }) {
  const IconComponent = ICON_MAP[name] || HelpCircle;
  return <IconComponent className={className} aria-hidden="true" />;
}
