import '../styles/globals.css';
import { SmoothScroll } from '../components/ui/smooth-scroll';

export default function App({ Component, pageProps }) {
  return (
    <SmoothScroll>
      <Component {...pageProps} />
    </SmoothScroll>
  );
}
