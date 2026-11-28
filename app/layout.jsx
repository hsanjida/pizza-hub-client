import './styles.css';
import { Shell } from '../components/shell';

export const metadata = {
  title: 'PizzaHub | Good pizza lives here',
  description: 'Discover neighborhood pizzerias and order a fresh slice across Dhaka.',
};

export default function Layout({ children }) {
  return <html lang="en" suppressHydrationWarning>
    <head><script dangerouslySetInnerHTML={{ __html: "try{document.documentElement.classList.toggle('dark',localStorage.getItem('pizzahub-theme')==='dark')}catch{}" }} /></head>
    <body><Shell>{children}</Shell></body>
  </html>;
}
