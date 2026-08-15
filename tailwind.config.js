/** @type {import('tailwindcss').Config} */
module.exports = {
    darkMode: ["class"],
    content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"],
  theme: {
  	extend: {
  		borderRadius: {
  			lg: 'var(--radius)',
  			md: 'calc(var(--radius) - 2px)',
  			sm: 'calc(var(--radius) - 4px)'
  		},
  		colors: {
			primary: "var(--color-primary)",
			secondary: "var(--color-secondary)",
			optional: "var(--color-optional)",
			background: "var(--color-background)",
			text: "var(--color-text)",
			"text-primary": "var(--color-text-primary)",
			"text-secondary": "var(--color-text-secondary)",
			"text-optional": "var(--color-text-optional)",
			"bg-primary": "var(--color-bg-primary)"
		},
		  
  	},
	safelist: ['animate-[fade-in_1s_ease-in-out]', 'animate-[fade-in-down_1s_ease-in-out]'],
  },
  
  plugins: [require("tailwindcss-animate")],
}
