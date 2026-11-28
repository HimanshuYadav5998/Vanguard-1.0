import React from 'react';

export function AngularPanel({
  children,
  size = 'md',
  className = '',
  as = 'div',
  ...props
}) {
  const Component = as;
  const chamferClass =
    size === 'sm' ? 'chamfer-sm' : size === 'lg' ? 'chamfer-lg' : 'chamfer-md';

  return (
    <Component
      className={`${chamferClass} border border-[#34343C] bg-[#25252B] ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
