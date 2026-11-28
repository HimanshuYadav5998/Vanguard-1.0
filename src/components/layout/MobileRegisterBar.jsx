import React from 'react';
import { RegisterButton } from '../ui/RegisterButton';

export function MobileRegisterBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#34343C] bg-[#101014]/95 px-4 py-2.5 backdrop-blur-md lg:hidden">
      <RegisterButton
        mode="primary"
        size="sm"
        className="w-full py-2.5 text-xs"
      />
    </div>
  );
}
