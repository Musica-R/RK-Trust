import useReveal from '../hooks/useReveal';

// Fades/slides its children in when they scroll into view. variant: up | left | right | zoom
export default function Reveal({ as: Tag = 'div', variant = 'up', delay = 0, className = '', children, ...rest }) {
  const [ref, seen] = useReveal();
  return (
    <Tag ref={ref} className={`rv rv-${variant} ${seen ? 'in' : ''} ${className}`} style={{ '--d': `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
}
