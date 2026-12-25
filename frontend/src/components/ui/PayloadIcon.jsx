import React, { useState } from 'react';
import { cn } from '../../utils/helpers';
import { Package } from 'lucide-react';

const PayloadIcon = ({ icon, name, className }) => {
  const [failedIcon, setFailedIcon] = useState(null);
  const isDataUri = typeof icon === 'string' && icon.startsWith('data:image/');

  if (isDataUri && failedIcon !== icon) {
    return (
      <div className={cn("rounded-2xl overflow-hidden border border-white/10 shrink-0 bg-white/5", className)}>
        <img
          src={icon}
          alt={name || 'Payload'}
          className="w-full h-full object-cover"
          onError={() => setFailedIcon(icon)}
        />
      </div>
    );
  }

  // Fallback: flat monochrome tile, no gradient or hue.
  return (
    <div
      className={cn("flex items-center justify-center border border-white/25 shrink-0 text-white relative overflow-hidden", className)}
      style={{ background: '#000000' }}
    >
      <Package className="w-1/2 h-1/2 opacity-90" />
    </div>
  );
};

export default PayloadIcon;
