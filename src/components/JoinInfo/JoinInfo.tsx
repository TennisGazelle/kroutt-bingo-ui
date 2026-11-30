import { Button } from '@mui/material';
import './JoinInfo.css';

interface JoinInfoProps {
  openScanner: () => void;
}

export function JoinInfo({ openScanner }: JoinInfoProps) {
  return (
    <section className="surface detail-panel join-panel" aria-labelledby="join-heading">
      <div className="join-copy">
        <h2 id="join-heading">Kroutt Bingo Night</h2>
        <p>Players: Watch your cards!</p>
        <p className="join-hint">Mark numbers as they appear on the big screen.</p>
      </div>
      <div className="join-well" aria-label="QR code and join link placeholder">
        <span className="qr-mark" aria-hidden="true">
          <i />
          <i />
          <i />
          <i />
        </span>
        <span>
          QR Code /
          <br />
          Join Link Space
        </span>
      </div>
      <Button className="scan-button" variant="text" onClick={openScanner}>
        📷 Mobile Scan (Beta)
      </Button>
    </section>
  );
}
