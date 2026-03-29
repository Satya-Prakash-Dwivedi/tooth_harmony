# Tooth Harmony Dental Clinic

A premium, high-performance, single-page React landing website designed for the Tooth Harmony Dental Clinic. Built with a focus on modern aesthetics, a smooth user experience, and lightning-fast performance.

## 🚀 Features

- **Beautiful Cinematic UI**: Deep Navy and Royal Cerulean brand colors, frosted glass effects, and a highly polished, spa-like medical aesthetic.
- **Framer Motion Animations**: Seamless scroll-entrance effects, dynamic sticky navigation, and a custom-built hero animation featuring an interactive clinic showcase.
- **Advanced Forms**: Features a custom-animated service dropdown menu and an engineered `react-day-picker` interactive calendar that safely prevents past bookings.
- **Brevo API Email Integration**: Automatically formats and sends an appointment request email directly to the clinic owner when a patient submits the booking form.
- **WhatsApp Direct Messaging**: Floating interactive buttons automatically open WhatsApp pre-filled with an appointment request.
- **Fully Responsive**: Flawless layout scaling from mobile viewports up to large desktop monitors.

## 🛠 Tech Stack

- **Framework**: React 19 + Vite
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Date Picking**: React Day Picker + Date-fns
- **Iconography**: Lucide React & React Icons
- **Email Service**: Brevo HTTP API

## ⚙️ Setup & Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd Tooth_Harmony
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Configure Environment Variables:**
   Create a `.env` file in the root directory and add the following keys. (Make sure you verify the sender email address in your Brevo account!)
   ```env
   VITE_BREVO_API_KEY=your_brevo_api_key_here
   VITE_OWNER_EMAIL=hello@toothharmonydentalclinic.com
   VITE_SENDER_EMAIL=noreply@toothharmonydentalclinic.com
   VITE_WHATSAPP_NUMBER=919876543210
   ```

4. **Start the development server:**
   ```bash
   npm run dev
   ```

## 🌍 Deployment

This project is fully optimized for **Vercel** (`vercel.json` included). 
1. Use the Vercel CLI (`npx vercel --prod`) or link your GitHub repository.
2. In the Vercel Dashboard, navigate to **Settings > Environment Variables** and paste in your 4 `.env` configuration keys.
3. Trigger a Redeploy to bundle the secure environment keys for production use.
