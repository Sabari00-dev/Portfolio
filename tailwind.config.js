/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{html,ts}"
  ],
  theme: {
    extend: {
      fontFamily: {
        floralis: ['Floralis']
      },
      backgroundImage: {
        man: "url('assets/images/man.png')",
        selfconfidence: "url('assets/images/self-confidence.png')",
        html: "url('assets/images/html.png')",
        css: "url('assets/images/css.png')",
        angular: "url('assets/images/angular.png')",
        java: "url('assets/images/java.png')",
        mysql: "url('assets/images/mysql.png')",
        linkedin: "url('assets/images/linkedin.png')",
        instagram: "url('assets/images/instagram.png')",
        twitter: "url('assets/images/twitter.png')",
        mail: "url('assets/images/mail.png')",
        github: "url('assets/images/github.png')",
        backtotop: "url('assets/images/backtotop.svg')",
        masterlogo: "url('assets/images/masterlogo2.png')",
        mainbackground: "url('assets/images/background.png')",
        background2: "url('assets/images/background2.jpg')",
        background3: "url('assets/images/background3.jpg')",
        background4: "url('assets/images/background4.jpg')",
        background6: "url('assets/images/background6.jpg')",

      },
    },
  },
  plugins: [],
}

