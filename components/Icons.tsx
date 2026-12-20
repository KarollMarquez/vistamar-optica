
import React from 'react';
import { Eye, Zap, Circle, Layers, Palette, Sparkles, Phone, MapPin, Calendar, Clock, CheckCircle, ArrowRight, Upload, Sparkle, Trash2 } from 'lucide-react';

import { Instagram, Facebook } from 'lucide-react';

const TikTok: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
    <path d="M16.6 5.82c-1.07-.93-1.74-2.28-1.74-3.77h-3.07v13.9a3.07 3.07 0 1 1-2.17-2.94V9.9a6.14 6.14 0 1 0 5.24 6.08V9.37a8.9 8.9 0 0 0 4.54 1.24V7.54c-.98 0-1.94-.3-2.74-.9a4.2 4.2 0 0 1-.06-.82z" />
  </svg>
);

export const IconMap: Record<string, React.FC<any>> = {
  eye: Eye,
  zap: Zap,
  circle: Circle,
  layers: Layers,
  palette: Palette,
  sparkles: Sparkles,
  phone: Phone,
  mapPin: MapPin,
  calendar: Calendar,
  clock: Clock,
  check: CheckCircle,
  arrow: ArrowRight,
  upload: Upload,
  sparkle: Sparkle,
  trash: Trash2,
  instagram: Instagram,
  facebook: Facebook,
  tiktok: TikTok
};
