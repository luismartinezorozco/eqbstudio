module.exports = {
    content: ['./index.html'],
    theme: {
        extend: {
            fontFamily: { 
                sans: ['Plus Jakarta Sans', 'Poppins', 'sans-serif'],
                display: ['Poppins', 'sans-serif']
            },
            colors: {
                brand: {
                    white: '#FFFFFF',
                    light: '#FAFAFB',
                    gray: '#EAECEF',
                    textDark: '#0F1115',
                    textSoft: '#4A505C',
                    /* Punto 13: Naranja vibrante para acentos/oscuro y tono accesible (>=4.5:1) para texto pequeño y botones con texto blanco */
                    accent: '#FF6A00',
                    accentHover: '#E55A00',
                    accentText: '#C74700',
                    accentBtnHover: '#A83B00'
                }
            },
            animation: {
                'blob': 'blob 10s infinite alternate cubic-bezier(0.4, 0, 0.2, 1)',
                'blob-reverse': 'blob 12s infinite alternate-reverse cubic-bezier(0.4, 0, 0.2, 1)',
                'float-smooth': 'floatSmooth 6s ease-in-out infinite',
            },
            keyframes: {
                blob: {
                    '0%': { transform: 'translate(0px, 0px) scale(1)' },
                    '33%': { transform: 'translate(30px, -40px) scale(1.08)' },
                    '66%': { transform: 'translate(-20px, 20px) scale(0.95)' },
                    '100%': { transform: 'translate(0px, 0px) scale(1)' },
                },
                floatSmooth: {
                    '0%, 100%': { transform: 'translateY(0px) rotate(0deg)' },
                    '50%': { transform: 'translateY(-14px) rotate(1.2deg)' },
                }
            }
        }
    }
};
