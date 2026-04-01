const VARIANTS = {
  primary: {
    cls: 'text-white text-p-xs font-medium rounded-sm transition-all disabled:opacity-40',
    sty: {
      background: 'linear-gradient(180deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0) 100%), #6E3FF3',
      boxShadow: '0px 1px 2px 0px rgba(90,54,191,0.48), 0px 0px 0px 1px #6E3FF3',
    },
  },
  secondary: {
    cls: 'text-dark-100 text-p-xs font-medium rounded-sm transition-all disabled:opacity-40',
    sty: {
      border: '1px solid #31353F',
      background: 'transparent',
      boxShadow: '0px 1px 2px 0px rgba(82,88,102,0.06)',
    },
  },
  'outline-blue': {
    cls: 'text-blue-700 text-p-xs font-medium rounded-sm transition-all hover:bg-blue-700/[.08]',
    sty: { border: '1px solid #375DFB' },
  },
  icon: {
    cls: 'flex items-center justify-center w-[32px] h-[32px] rounded-xs text-dark-400 hover:text-dark-100 hover:bg-dark-700 transition-colors',
    sty: {},
  },
};

const Btn = ({ variant = 'primary', className = '', style, children, ...props }) => {
  const { cls, sty } = VARIANTS[variant];
  return (
    <button
      className={`${cls}${className ? ` ${className}` : ''}`}
      style={{ ...sty, ...style }}
      {...props}
    >
      {children}
    </button>
  );
};

export default Btn;
