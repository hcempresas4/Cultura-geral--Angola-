import React from 'react';
import {
  BookOpen,
  Building2,
  Globe,
  Landmark,
  MapPin,
  Music,
  Scale,
  TrendingUp,
} from 'lucide-react';
import { Category } from '../types';

interface CategoryIconProps {
  name: Category['iconName'];
  className?: string;
}

export const CategoryIcon: React.FC<CategoryIconProps> = ({ name, className = 'h-5 w-5' }) => {
  switch (name) {
    case 'Landmark':
      return <Landmark className={className} aria-hidden="true" />;
    case 'MapPin':
      return <MapPin className={className} aria-hidden="true" />;
    case 'Scale':
      return <Scale className={className} aria-hidden="true" />;
    case 'TrendingUp':
      return <TrendingUp className={className} aria-hidden="true" />;
    case 'Music':
      return <Music className={className} aria-hidden="true" />;
    case 'Building2':
      return <Building2 className={className} aria-hidden="true" />;
    case 'Globe':
      return <Globe className={className} aria-hidden="true" />;
    case 'BookOpen':
    default:
      return <BookOpen className={className} aria-hidden="true" />;
  }
};
