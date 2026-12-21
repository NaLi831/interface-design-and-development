tailwind.config = {
  theme: {
    extend: {
      screens: {
        sm: '480px',
        md: '768px',
        lg: '1200px',
        xl: '1440px',
        '2xl': '1536px',
      },
      colors: {
        primary: {
          DEFAULT: '#A259FF',
          dark: '#7B3FE4',
        },
        ink: '#2B2B2B',
        surface: '#3B3B3B',
        muted: '#858584',
        light: '#CCCCCC',
        jade: '#00AC4F',
      },
      fontFamily: {
        sans: ['"Work Sans"', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        mono: ['"Space Mono"', 'ui-monospace', 'SFMono-Regular', 'monospace'],
      },
      borderRadius: {
        card: '20px',
      },
      maxWidth: {
        site: '1050px',
      },
      backgroundImage: {
        'highlight-fade':
          'linear-gradient(180deg, rgba(162, 89, 255, 0) 0%, #A259FF 100%)',
      },
      boxShadow: {
        menu: '0 24px 48px -16px rgba(0, 0, 0, 0.55)',
      },
    },
  },
};
